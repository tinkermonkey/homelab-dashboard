import { config } from '../config.js';
import { fetchWithTimeout } from '../utils/fetch-with-timeout.js';
import { SERVER_REGISTRY } from '../cluster-config.js';

interface EsAggResponse {
  aggregations: {
    over_time: {
      buckets: Array<{
        key: number;
        bytes: { value: number | null };
      }>;
    };
  };
}

// Maps dashboard server ID → LAN IP for flow matching. Derived from the
// authoritative SERVER_REGISTRY so it never drifts from the real host IPs.
// Every address a host's traffic shows up under at the UDM.
const SERVER_IP_MAP: Record<string, string[]> = Object.fromEntries(
  SERVER_REGISTRY.map((s) => [s.id, [s.ip, ...(s.flowIps ?? [])]]),
);

export class ElastiFlowClient {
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

  // The external networks (by AS organization) a host sent traffic to in the
  // last 24 h, heaviest first. ElastiFlow sees flows at the UDM, so this is
  // what crossed the WAN; it is sampled, so volumes are lower bounds.
  async getExternalPeers(hostname: string, size = 4): Promise<Array<{ org: string; bytes: number }>> {
    const ips = SERVER_IP_MAP[hostname];
    if (!ips) return [];
    const response = await fetchWithTimeout(`${this.baseUrl}/elastiflow-flow-ecs-*/_search`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({
        size: 0,
        query: {
          bool: {
            filter: [
              { range: { '@timestamp': { gte: 'now-24h' } } },
              { term: { 'flow.locality': 'public' } },
              { terms: { 'client.ip': ips } },
            ],
          },
        },
        aggs: {
          orgs: {
            terms: { field: 'server.as.organization.name', size, order: { bytes: 'desc' } },
            aggs: { bytes: { sum: { field: 'network.bytes' } } },
          },
        },
      }),
      timeout: 15000,
    });
    if (!response.ok) throw new Error(`ElastiFlow query failed: HTTP ${response.status}`);
    const data = (await response.json()) as {
      aggregations?: { orgs: { buckets: Array<{ key: string; bytes: { value: number } }> } };
    };
    return (data.aggregations?.orgs.buckets ?? []).map(b => ({ org: b.key, bytes: b.bytes.value ?? 0 }));
  }

  // Returns 48 half-hour buckets of bytes/sec for a server (by LAN IP)
  // hostname here is the dashboard server ID (t5610/petit-cochon/hp7052)
  async getHostThroughput(hostname: string): Promise<number[]> {
    const ips = SERVER_IP_MAP[hostname];
    if (!ips) return [];

    const now = Date.now();
    const start = now - 24 * 60 * 60 * 1000;

    const url = `${this.baseUrl}/elastiflow-flow-ecs-*/_search`;
    const body = {
      size: 0,
      query: {
        bool: {
          should: [
            { terms: { 'source.ip': ips } },
            { terms: { 'destination.ip': ips } },
          ],
          minimum_should_match: 1,
          filter: [{ range: { '@timestamp': { gte: start, lte: now } } }],
        },
      },
      aggs: {
        over_time: {
          date_histogram: { field: '@timestamp', fixed_interval: '30m' },
          aggs: { bytes: { sum: { field: 'network.bytes' } } },
        },
      },
    };

    try {
      const response = await fetchWithTimeout(url, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(body),
        timeout: 15000,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = (await response.json()) as EsAggResponse;

      return data.aggregations.over_time.buckets
        .slice(-48)
        .map((b) => {
          const bytes = b.bytes.value ?? 0;
          // Convert bytes per 30-min bucket to Mbps average
          return Math.round((bytes / (30 * 60) / 125000) * 1000) / 1000;
        });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`ElastiFlow query failed: ${message}`, { cause: error });
    }
  }
}

export const elastiflowClient = new ElastiFlowClient();
