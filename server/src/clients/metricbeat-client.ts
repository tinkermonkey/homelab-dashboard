import { config } from '../config.js';
import { fetchWithTimeout } from '../utils/fetch-with-timeout.js';

interface EsResponse {
  aggregations: {
    over_time: {
      buckets: Array<{
        key: number;
        doc_count: number;
        value: { value: number | null };
      }>;
    };
  };
}

interface EsLatestResponse {
  hits: {
    hits: Array<{ _source: Record<string, unknown> }>;
  };
}

export interface HostSnapshot {
  timestamp: string;
  memTotalBytes: number | null;
  memUsedBytes: number | null;
  lanIp: string | null;
  os: string;
}

export interface InterfaceRate {
  name: string;
  inMbps: number;
  outMbps: number;
}

// lo/lo0, veth pairs, and macOS's own virtual interfaces (AirDrop, Apple
// peripheral, low-latency WLAN, tunnels that aren't Tailscale's, VM networks).
const IGNORED_INTERFACE = /^(lo\d*|veth.*|anpi\d+|ap\d+|awdl\d+|llw\d+|nan\d+|gif\d+|stf\d+|utun\d+|vmenet\d+|bridge\d+)$/;

export class MetricbeatClient {
  private baseUrl: string;
  private authHeader: string;

  constructor(
    baseUrl: string = config.elastiflowUrl,
    user: string = config.elastiflowUser,
    password: string = config.elastiflowPassword
  ) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.authHeader = user
      ? `Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`
      : '';
  }

  private getHeaders(): Record<string, string> {
    const h: Record<string, string> = { 'Content-Type': 'application/json' };
    if (this.authHeader) h['Authorization'] = this.authHeader;
    return h;
  }

  private async search(body: unknown): Promise<unknown> {
    const url = `${this.baseUrl}/metricbeat-*/_search`;
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
      timeout: 15000,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Returns 48 half-hour buckets of avg values (0-100 pct) over last 24h.
  // A bucket with no samples is null, so callers can tell "no data" from 0.
  private async histogramFor(
    hostname: string,
    metricsetName: string,
    field: string,
    extraFilter?: unknown
  ): Promise<Array<number | null>> {
    const now = Date.now();
    const start = now - 24 * 60 * 60 * 1000;

    const must: unknown[] = [
      { match: { 'metricset.name': metricsetName } },
      { match: { 'host.name': hostname } },
    ];
    if (extraFilter) must.push(extraFilter);

    const data = (await this.search({
      size: 0,
      query: {
        bool: {
          must,
          filter: [{ range: { '@timestamp': { gte: start, lte: now } } }],
        },
      },
      aggs: {
        over_time: {
          date_histogram: { field: '@timestamp', fixed_interval: '30m' },
          aggs: { value: { avg: { field } } },
        },
      },
    })) as EsResponse;

    return data.aggregations.over_time.buckets
      .slice(-48)
      .map((b) => {
        const v = b.value.value;
        return v !== null ? Math.round(v * 100 * 10) / 10 : null;
      });
  }

  async getCpuHistory(hostname: string): Promise<Array<number | null>> {
    return this.histogramFor(hostname, 'cpu', 'system.cpu.total.norm.pct');
  }

  async getMemoryHistory(hostname: string): Promise<Array<number | null>> {
    return this.histogramFor(hostname, 'memory', 'system.memory.actual.used.pct');
  }

  async getDiskHistory(hostname: string): Promise<Array<number | null>> {
    return this.histogramFor(
      hostname,
      'filesystem',
      'system.filesystem.used.pct',
      { match: { 'system.filesystem.mount_point': '/' } }
    );
  }

  async getLoadAverage(hostname: string): Promise<string> {
    const data = (await this.search({
      size: 1,
      sort: [{ '@timestamp': 'desc' }],
      query: {
        bool: {
          must: [
            { match: { 'metricset.name': 'load' } },
            { match: { 'host.name': hostname } },
          ],
        },
      },
      _source: ['system.load'],
    })) as EsLatestResponse;

    const src = data.hits.hits[0]?._source as { system?: { load?: { '1': number; '5': number; '15': number } } } | undefined;
    const load = src?.system?.load;
    if (!load) throw new Error(`No load data for ${hostname}`);
    const r = (v: number) => Math.round(v * 100) / 100;
    return `${r(load['1'])} / ${r(load['5'])} / ${r(load['15'])}`;
  }

  // Latest root-filesystem capacity for a host (mount '/') from the system module.
  // Returns null when the host has no recent filesystem sample.
  async getFilesystemCapacity(hostname: string): Promise<{
    usedPct: number;
    usedBytes: number;
    totalBytes: number;
    freeBytes: number;
  } | null> {
    const data = (await this.search({
      size: 1,
      sort: [{ '@timestamp': 'desc' }],
      query: {
        bool: {
          must: [
            { term: { 'event.module': 'system' } },
            { match: { 'metricset.name': 'filesystem' } },
            { match: { 'host.name': hostname } },
            { match: { 'system.filesystem.mount_point': '/' } },
          ],
        },
      },
      _source: ['system.filesystem'],
    })) as EsLatestResponse;

    const fs = (data.hits.hits[0]?._source as {
      system?: { filesystem?: { used?: { pct?: number; bytes?: number }; total?: number; free?: number } };
    } | undefined)?.system?.filesystem;

    if (!fs || fs.total == null) return null;

    return {
      usedPct: Math.round((fs.used?.pct ?? 0) * 1000) / 10,
      usedBytes: fs.used?.bytes ?? 0,
      totalBytes: fs.total ?? 0,
      freeBytes: fs.free ?? 0,
    };
  }

  // The newest memory sample for a host: when it was taken (to tell a live host
  // from one that stopped reporting), memory in use, its LAN IP and its OS.
  // Returns null when the host has never reported.
  async getHostSnapshot(hostname: string): Promise<HostSnapshot | null> {
    const data = (await this.search({
      size: 1,
      sort: [{ '@timestamp': 'desc' }],
      query: {
        bool: {
          filter: [
            // The docker module has a 'memory' metricset too
            { term: { 'event.module': 'system' } },
            { term: { 'metricset.name': 'memory' } },
            { term: { 'host.name': hostname } },
          ],
        },
      },
      _source: ['@timestamp', 'host.ip', 'host.os.name', 'host.os.version', 'system.memory.total', 'system.memory.actual.used'],
    })) as EsLatestResponse;

    const src = data.hits.hits[0]?._source as {
      '@timestamp'?: string;
      host?: { ip?: string[] | string; os?: { name?: string; version?: string } };
      system?: { memory?: { total?: number; actual?: { used?: { bytes?: number; pct?: number } } } };
    } | undefined;
    if (!src?.['@timestamp']) return null;

    const ips = Array.isArray(src.host?.ip) ? src.host!.ip : src.host?.ip ? [src.host.ip] : [];
    const os = src.host?.os;
    // "24.04.5 LTS (Noble Numbat)" → "24.04"
    const version = os?.version?.match(/^\d+(\.\d+)?/)?.[0] ?? '';
    return {
      timestamp: src['@timestamp'],
      memTotalBytes: src.system?.memory?.total ?? null,
      memUsedBytes: src.system?.memory?.actual?.used?.bytes ?? null,
      lanIp: ips.find((ip) => /^192\.168\./.test(ip)) ?? null,
      os: os?.name ? `${os.name}${version ? ` ${version}` : ''}` : '',
    };
  }

  // Throughput per network interface over the last few minutes, from the
  // cumulative byte counters of the system/network metricset. Loopback, veth
  // pairs and macOS's private virtual interfaces are left out.
  async getInterfaceRates(hostname: string, windowMinutes = 5): Promise<InterfaceRate[]> {
    const data = (await this.search({
      size: 0,
      query: {
        bool: {
          filter: [
            { term: { 'event.module': 'system' } },
            { term: { 'metricset.name': 'network' } },
            { term: { 'host.name': hostname } },
            { range: { '@timestamp': { gte: `now-${windowMinutes}m` } } },
          ],
        },
      },
      aggs: {
        ifaces: {
          terms: { field: 'system.network.name', size: 100 },
          aggs: {
            first: { min: { field: '@timestamp' } },
            last: { max: { field: '@timestamp' } },
            inMin: { min: { field: 'system.network.in.bytes' } },
            inMax: { max: { field: 'system.network.in.bytes' } },
            outMin: { min: { field: 'system.network.out.bytes' } },
            outMax: { max: { field: 'system.network.out.bytes' } },
          },
        },
      },
    })) as { aggregations?: { ifaces: { buckets: Array<Record<string, { value: number | null }> & { key: string }> } } };

    const rates: InterfaceRate[] = [];
    for (const b of data.aggregations?.ifaces.buckets ?? []) {
      if (IGNORED_INTERFACE.test(b.key)) continue;
      const seconds = ((b.last.value ?? 0) - (b.first.value ?? 0)) / 1000;
      const rate = (max: number | null, min: number | null) =>
        seconds > 0 && max != null && min != null ? ((max - min) * 8) / seconds / 1e6 : 0;
      rates.push({
        name: b.key,
        inMbps: Math.round(rate(b.inMax.value, b.inMin.value) * 1000) / 1000,
        outMbps: Math.round(rate(b.outMax.value, b.outMin.value) * 1000) / 1000,
      });
    }
    return rates.sort((a, b) => a.name.localeCompare(b.name));
  }

}

export const metricbeatClient = new MetricbeatClient();
