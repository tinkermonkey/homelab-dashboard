import type { Container, ContainerSummary, DOCKER_DATA, LAB_DATA, Server } from '@homelab/shared';
import type { FastifyBaseLogger } from 'fastify';
import { elastiflowClient } from '../clients/elastiflow-client.js';
import { metricbeatClient, type HostSnapshot, type InterfaceRate } from '../clients/metricbeat-client.js';
import { mcpClient } from '../clients/mcp-client.js';
import { SERVER_REGISTRY } from '../cluster-config.js';
import { recordWanSample, wanHistory, wanRates, type UdmWanSubsystem } from './wan.js';

const HOSTS_WITH_METRICS = SERVER_REGISTRY.filter(s => s.metricsHostname !== null);

// A host whose newest Metricbeat sample is older than this is shown offline.
export const OFFLINE_AFTER_MS = 5 * 60 * 1000;

// Physical NICs: the host's NET figure sums these (not docker bridges or tunnels).
export const PHYSICAL_INTERFACE = /^(en\d+|enp\w+|eno\d+|eth\d+|wlan\d+|wlp\w+)$/;

interface UdmClient {
  hostname?: string;
  ip?: string;
  is_wired?: boolean;
  uptime_s?: number;
}

function secondsToUptimeString(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  return `${days}d ${hours}h`;
}

// GB with one decimal below 100 GB and none above, so "250/456" fits a card
function gb(bytes: number): string {
  const v = bytes / 1024 ** 3;
  return v >= 100 ? v.toFixed(0) : v.toFixed(1);
}

// The newest bucket that has data. A half-hour bucket that has just started
// may be empty, which used to show every host at 0%.
export function latest(hist: Array<number | null>): number {
  for (let i = hist.length - 1; i >= 0; i--) {
    const v = hist[i];
    if (v != null) return v;
  }
  return 0;
}

// Sparklines draw a gap as 0, so carry the last value across empty buckets
// (and drop the empty ones before the first sample).
export function fillGaps(hist: Array<number | null>): number[] {
  const out: number[] = [];
  let prev: number | null = null;
  for (const v of hist) {
    if (v != null) prev = v;
    if (prev != null) out.push(prev);
  }
  return out;
}

export function containerState(c: Container): ContainerSummary['state'] {
  if (c.state === 'updating' || c.health === 'pulling') return 'updating';
  if (c.state === 'exited') return c.health === 'failed' ? 'failed' : 'stopped';
  if (c.health === 'unhealthy' || c.health === 'failed') return 'failed';
  if (c.health === 'degraded') return 'degraded';
  return 'running';
}

// Every container in the Docker inventory, summarised for the cluster payload.
export function containersFromDocker(docker: DOCKER_DATA | null): ContainerSummary[] {
  return (docker?.hosts ?? []).flatMap(h =>
    h.containers.map(c => ({
      id: c.name,
      host: h.id,
      image: c.image,
      version: c.tag,
      state: containerState(c),
      meta: c.uptime,
    })),
  );
}

interface HostMetrics {
  serverId: string;
  cpu: Array<number | null>;
  mem: Array<number | null>;
  disk: Array<number | null>;
  load: string | null;
  snapshot: HostSnapshot | null;
  diskCap: Awaited<ReturnType<typeof metricbeatClient.getFilesystemCapacity>>;
  ifaces: InterfaceRate[];
}

export async function transformMetrics(
  labData: LAB_DATA,
  logger: FastifyBaseLogger,
  docker: DOCKER_DATA | null = null,
  now = Date.now(),
): Promise<{ data: LAB_DATA; degraded: string[] }> {
  const degraded: string[] = [];
  const result: LAB_DATA = { ...labData, servers: labData.servers.map(s => ({ ...s })) };

  // Host metrics from Metricbeat (Elasticsearch)
  const settled = await Promise.allSettled(
    HOSTS_WITH_METRICS.map(async (spec): Promise<HostMetrics> => {
      const h = spec.metricsHostname!;
      const [cpu, mem, disk, load, snapshot, diskCap, ifaces] = await Promise.all([
        metricbeatClient.getCpuHistory(h),
        metricbeatClient.getMemoryHistory(h),
        metricbeatClient.getDiskHistory(h),
        metricbeatClient.getLoadAverage(h).catch(() => null),
        metricbeatClient.getHostSnapshot(h),
        metricbeatClient.getFilesystemCapacity(h),
        metricbeatClient.getInterfaceRates(h),
      ]);
      return { serverId: spec.id, cpu, mem, disk, load, snapshot, diskCap, ifaces };
    }),
  );

  let metricbeatFailed = false;
  for (const s of settled) {
    if (s.status === 'rejected') {
      metricbeatFailed = true;
      logger.error({ err: s.reason }, 'Failed to fetch host metrics');
      continue;
    }
    const m = s.value;
    const server = result.servers.find(x => x.id === m.serverId);
    if (!server) continue;

    const seenAt = m.snapshot ? Date.parse(m.snapshot.timestamp) : NaN;
    const online = Number.isFinite(seenAt) && now - seenAt < OFFLINE_AFTER_MS;
    server.lastSeen = m.snapshot?.timestamp ?? null;
    server.os = m.snapshot?.os ?? '';
    if (m.snapshot?.lanIp) server.ip = m.snapshot.lanIp;
    if (!online) {
      // Old samples would read as current; show the host as offline instead.
      server.status = 'offline';
      continue;
    }

    server.cpu = { v: latest(m.cpu), hist: fillGaps(m.cpu) };
    server.mem = {
      ...server.mem,
      v: latest(m.mem),
      hist: fillGaps(m.mem),
      used: m.snapshot?.memUsedBytes != null ? gb(m.snapshot.memUsedBytes) : '',
      total: m.snapshot?.memTotalBytes != null ? gb(m.snapshot.memTotalBytes) : '',
    };
    server.disk = {
      ...server.disk,
      v: m.diskCap?.usedPct ?? latest(m.disk),
      hist: fillGaps(m.disk),
      used: m.diskCap ? gb(m.diskCap.usedBytes) : '',
      total: m.diskCap ? gb(m.diskCap.totalBytes) : '',
    };
    server.interfaces = m.ifaces;
    const nics = m.ifaces.filter(i => PHYSICAL_INTERFACE.test(i.name));
    const down = nics.reduce((sum, i) => sum + i.inMbps, 0);
    const up = nics.reduce((sum, i) => sum + i.outMbps, 0);
    server.net = { ...server.net, v: Math.round((down + up) * 100) / 100, down: down.toFixed(1), up: up.toFixed(1) };
    server.load = m.load ?? '';
    server.status = server.mem.v >= 80 || server.cpu.v >= 90 ? 'warn' : 'ok';
  }
  if (metricbeatFailed) degraded.push('metricbeat');

  // Gateway identity, WAN throughput and ping, and host uptime from the UDM
  try {
    const [healthRaw, clientsRaw] = await Promise.all([
      mcpClient.callTool('udm_get_network_health'),
      mcpClient.callTool('udm_get_connected_clients'),
    ]);

    const subsystems: UdmWanSubsystem[] = (healthRaw as { result?: UdmWanSubsystem[] })?.result ?? [];
    const wan = subsystems.find(s => s.subsystem === 'wan');
    const www = subsystems.find(s => s.subsystem === 'www');
    const vpn = subsystems.find(s => s.subsystem === 'vpn') as
      | { remote_user_num_active?: number; remote_user_num_inactive?: number }
      | undefined;
    const wlan = subsystems.find(s => s.subsystem === 'wlan');
    const lan = subsystems.find(s => s.subsystem === 'lan');

    const rates = wanRates(subsystems);
    if (rates) recordWanSample(rates, now);
    const hist = wanHistory();
    const gwStats = wan?.['gw_system-stats'];

    result.gateway = {
      ...result.gateway,
      isp: wan?.isp_name ?? '',
      publicIp: wan?.wan_ip ?? '',
      asn: wan?.asn != null ? String(wan.asn) : '',
      hostname: wan?.gw_name ?? '',
      pingMs: wan?.uptime_stats?.WAN?.latency_average ?? 0,
      status: !wan ? 'offline' : wan.status === 'ok' ? 'online' : 'degraded',
      statusFor: gwStats?.uptime ? secondsToUptimeString(parseInt(gwStats.uptime, 10)) : '',
      cpuPct: gwStats?.cpu != null ? Math.round(parseFloat(gwStats.cpu) * 10) / 10 : undefined,
      memPct: gwStats?.mem != null ? Math.round(parseFloat(gwStats.mem) * 10) / 10 : undefined,
      downMbps: rates?.downMbps ?? 0,
      upMbps: rates?.upMbps ?? 0,
      downHist: hist.down,
      upHist: hist.up,
      wwwLatencyMs: www?.latency,
      speedtestDownMbps: www?.xput_down,
      speedtestUpMbps: www?.xput_up,
      speedtestAt: www?.speedtest_lastrun ? new Date(www.speedtest_lastrun * 1000).toISOString() : undefined,
      wlanStatus: wlan ? (wlan.status === 'ok' ? 'ok' : 'error') : undefined,
      lanStatus: lan ? (lan.status === 'ok' ? 'ok' : 'error') : undefined,
      vpnPeers: (vpn?.remote_user_num_active ?? 0) + (vpn?.remote_user_num_inactive ?? 0),
      vpnPeersActive: vpn?.remote_user_num_active ?? 0,
    };

    const clients: UdmClient[] = (clientsRaw as { result?: UdmClient[] })?.result ?? [];
    result.gateway.clientsTotal = clients.length;
    for (const spec of SERVER_REGISTRY) {
      const client = clients.find(c => c.hostname === spec.hostname && c.is_wired);
      const server = result.servers.find(s => s.id === spec.id);
      if (client?.uptime_s && server && server.status !== 'offline') {
        server.uptime = secondsToUptimeString(client.uptime_s);
      }
    }
  } catch (error) {
    logger.error({ err: error }, 'Error fetching UDM network health');
    degraded.push('udm');
  }

  // Per-host traffic history from ElastiFlow (flows seen at the UDM)
  const flows = await Promise.allSettled(
    SERVER_REGISTRY.map(spec => elastiflowClient.getHostThroughput(spec.id)),
  );
  flows.forEach((f, idx) => {
    const server = result.servers.find(s => s.id === SERVER_REGISTRY[idx].id);
    if (f.status === 'fulfilled' && server && f.value.length > 0) {
      server.net = { ...server.net, hist: f.value };
    }
  });
  if (flows.some(f => f.status === 'rejected')) degraded.push('elastiflow');

  // Containers and applications from the Docker inventory
  if (docker) {
    for (const server of result.servers) {
      const host = docker.hosts.find(h => h.id === server.id);
      server.containers = host ? host.containers.filter(c => c.state === 'running').length : 0;
    }
    result.containers = containersFromDocker(docker);
  } else {
    degraded.push('docker');
  }

  // Cluster summary: hosts reporting, and the shortest uptime among them
  const online = result.servers.filter((s: Server) => s.status !== 'offline');
  const uptimes = online
    .map(s => s.uptime.match(/^(\d+)d (\d+)h$/))
    .filter((m): m is RegExpMatchArray => m !== null)
    .map(m => parseInt(m[1], 10) * 24 + parseInt(m[2], 10));
  const minHours = uptimes.length > 0 ? Math.min(...uptimes) : 0;
  result.cluster = {
    ...result.cluster,
    hostsOnline: online.length,
    hostsTotal: result.servers.length,
    uptimeDays: Math.floor(minHours / 24),
    uptimeHours: minHours % 24,
    lastSync: new Date(now).toISOString(),
  };

  return { data: result, degraded };
}
