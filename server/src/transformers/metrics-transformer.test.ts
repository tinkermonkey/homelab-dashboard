import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  containersFromDocker,
  containerState,
  fillGaps,
  latest,
  transformMetrics,
  OFFLINE_AFTER_MS,
} from './metrics-transformer.js';
import { clearWanHistory } from './wan.js';
import { elastiflowClient } from '../clients/elastiflow-client.js';
import { metricbeatClient } from '../clients/metricbeat-client.js';
import { mcpClient } from '../clients/mcp-client.js';
import { emptyLabData } from '../lab-data.js';
import type { Container, DOCKER_DATA } from '@homelab/shared';
import type { FastifyBaseLogger } from 'fastify';

const NOW = Date.parse('2026-12-01T12:00:00Z');
const mockLogger = { error: vi.fn(), warn: vi.fn(), info: vi.fn() } as unknown as FastifyBaseLogger;

const container = (over: Partial<Container>): Container => ({
  id: 'abc', name: 'caddy', image: 'caddy', tag: '2.8', state: 'running', health: 'healthy',
  uptime: 'Up 2 days', ports: [], mounts: [], networks: [], size: '', cpu: 0, mem: 0, ...over,
});

const docker: DOCKER_DATA = {
  hosts: [
    { id: 't5610', engine: '29', compose: '2', networks: [], volumes: [], containers: [
      container({ name: 'caddy' }),
      container({ name: 'kibana', health: 'unhealthy' }),
      container({ name: 'old', state: 'exited', health: 'stopped' }),
    ] },
    { id: 'hp7052', engine: '29', compose: '2', networks: [], volumes: [], containers: [container({ name: 'unbound' })] },
  ],
};

const udmHealth = {
  result: [
    {
      subsystem: 'wan', status: 'ok', wan_ip: '73.17.10.192', isp_name: 'Comcast Cable', asn: 7922,
      gw_name: 'A Bigger Dream', 'rx_bytes-r': 1_250_000, 'tx_bytes-r': 250_000,
      uptime_stats: { WAN: { latency_average: 16 } },
      'gw_system-stats': { cpu: '9.7', mem: '64.7', uptime: '276585' },
    },
    { subsystem: 'www', status: 'ok', latency: 22, xput_down: 942, xput_up: 404, speedtest_lastrun: 1796045071 },
    { subsystem: 'wlan', status: 'ok' },
    { subsystem: 'lan', status: 'error' },
    { subsystem: 'vpn', status: 'ok', remote_user_num_active: 1, remote_user_num_inactive: 2 },
  ],
};

const udmClients = {
  result: [
    { hostname: 't5610', is_wired: true, uptime_s: 3 * 86400 + 4 * 3600 },
    { hostname: 'hp7052', is_wired: true, uptime_s: 5 * 86400 },
    { hostname: 'petit-cochon', is_wired: true, uptime_s: 86400 },
  ],
};

function snapshot(ageMs: number, lanIp = '192.168.0.10') {
  return {
    timestamp: new Date(NOW - ageMs).toISOString(),
    memTotalBytes: 16 * 1024 ** 3,
    memUsedBytes: 4 * 1024 ** 3,
    lanIp,
    os: 'Ubuntu 24.04',
  };
}

function setupMocks({ petitCochonAgeMs = 60 * 24 * 3600 * 1000 } = {}) {
  vi.spyOn(metricbeatClient, 'getCpuHistory').mockResolvedValue([10, 20, null]);
  vi.spyOn(metricbeatClient, 'getMemoryHistory').mockResolvedValue([25, null]);
  vi.spyOn(metricbeatClient, 'getDiskHistory').mockResolvedValue([50]);
  vi.spyOn(metricbeatClient, 'getLoadAverage').mockResolvedValue('1.5 / 1.8 / 2.0');
  vi.spyOn(metricbeatClient, 'getHostSnapshot').mockImplementation(async (h) =>
    h === 'petit-cochon' ? snapshot(petitCochonAgeMs) : snapshot(30_000, h === 't5610' ? '192.168.4.74' : '192.168.0.10'));
  vi.spyOn(metricbeatClient, 'getFilesystemCapacity').mockResolvedValue({
    usedPct: 57.9, usedBytes: 100 * 1024 ** 3, totalBytes: 200 * 1024 ** 3, freeBytes: 100 * 1024 ** 3,
  });
  vi.spyOn(metricbeatClient, 'getInterfaceRates').mockResolvedValue([
    { name: 'enp0s25', inMbps: 3, outMbps: 1 },
    { name: 'docker0', inMbps: 50, outMbps: 50 },
    { name: 'tailscale0', inMbps: 9, outMbps: 9 },
  ]);
  vi.spyOn(mcpClient, 'callTool').mockImplementation(async (tool) => {
    if (tool === 'udm_get_network_health') return udmHealth;
    if (tool === 'udm_get_connected_clients') return udmClients;
    return {};
  });
  vi.spyOn(elastiflowClient, 'getHostThroughput').mockResolvedValue([1.5]);
}

describe('latest / fillGaps', () => {
  it('takes the newest bucket that has data', () => {
    expect(latest([10, 20, null])).toBe(20);
    expect(latest([null, null])).toBe(0);
  });

  it('carries values across empty buckets and drops leading gaps', () => {
    expect(fillGaps([null, 5, null, 7, null])).toEqual([5, 5, 7, 7]);
  });
});

describe('containerState / containersFromDocker', () => {
  it('maps Docker state and health onto application state', () => {
    expect(containerState(container({}))).toBe('running');
    expect(containerState(container({ health: 'unhealthy' }))).toBe('failed');
    expect(containerState(container({ state: 'exited', health: 'stopped' }))).toBe('stopped');
    expect(containerState(container({ health: 'pulling' }))).toBe('updating');
  });

  it('lists every container as an application on its host', () => {
    const apps = containersFromDocker(docker);
    expect(apps.map(a => `${a.host}/${a.id}`)).toEqual(['t5610/caddy', 't5610/kibana', 't5610/old', 'hp7052/unbound']);
    expect(apps[0]).toMatchObject({ image: 'caddy', version: '2.8', state: 'running', meta: 'Up 2 days' });
  });
});

describe('transformMetrics', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    clearWanHistory();
  });

  it('reports nothing degraded when every source answers', async () => {
    setupMocks();
    const { degraded } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    expect(degraded).toEqual([]);
  });

  it('fills current values, memory, disk and NIC throughput for a live host', async () => {
    setupMocks();
    const { data } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    const t = data.servers.find(s => s.id === 't5610')!;
    expect(t.status).toBe('ok');
    expect(t.ip).toBe('192.168.4.74');
    expect(t.os).toBe('Ubuntu 24.04');
    expect(t.cpu).toEqual({ v: 20, hist: [10, 20, 20] });
    expect(t.mem).toMatchObject({ v: 25, used: '4.0', total: '16.0' });
    expect(t.disk).toMatchObject({ v: 57.9, used: '100', total: '200' });
    // Physical NICs only: docker0 and tailscale0 are left out of NET
    expect(t.net).toMatchObject({ down: '3.0', up: '1.0', v: 4, hist: [1.5] });
    expect(t.load).toBe('1.5 / 1.8 / 2.0');
    expect(t.interfaces.map(i => i.name)).toEqual(['enp0s25', 'docker0', 'tailscale0']);
    expect(t.uptime).toBe('3d 4h');
  });

  it('shows a host whose last Metricbeat sample is stale as offline, with no current values', async () => {
    setupMocks({ petitCochonAgeMs: OFFLINE_AFTER_MS + 1000 });
    const { data } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    const pc = data.servers.find(s => s.id === 'petit-cochon')!;
    expect(pc.status).toBe('offline');
    expect(pc.cpu.v).toBe(0);
    expect(pc.load).toBe('');
    expect(pc.uptime).toBe('');
    expect(pc.lastSeen).toBe(new Date(NOW - OFFLINE_AFTER_MS - 1000).toISOString());
    expect(data.cluster.hostsOnline).toBe(3);
    expect(data.cluster.hostsTotal).toBe(4);
  });

  it('reads the WAN link, speedtest and gateway from the UDM', async () => {
    setupMocks();
    const { data } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    expect(data.gateway).toMatchObject({
      isp: 'Comcast Cable', asn: '7922', publicIp: '73.17.10.192', hostname: 'A Bigger Dream',
      status: 'online', pingMs: 16, downMbps: 10, upMbps: 2, downHist: [10], upHist: [2],
      cpuPct: 9.7, memPct: 64.7, statusFor: '3d 4h', wwwLatencyMs: 22,
      speedtestDownMbps: 942, speedtestUpMbps: 404, speedtestAt: '2026-11-30T13:24:31.000Z',
      wlanStatus: 'ok', lanStatus: 'error', vpnPeers: 3, vpnPeersActive: 1, clientsTotal: 3,
    });
  });

  it('counts running containers per host and lists containers from Docker', async () => {
    setupMocks();
    const { data } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    expect(data.servers.find(s => s.id === 't5610')!.containers).toBe(2);
    expect(data.servers.find(s => s.id === 'hp7052')!.containers).toBe(1);
    expect(data.containers).toHaveLength(4);
  });

  it('marks docker degraded when the inventory is unavailable', async () => {
    setupMocks();
    const { data, degraded } = await transformMetrics(emptyLabData(), mockLogger, null, NOW);
    expect(degraded).toContain('docker');
    expect(data.containers).toEqual([]);
  });

  it('marks the UDM degraded when its tools fail', async () => {
    setupMocks();
    vi.spyOn(mcpClient, 'callTool').mockRejectedValue(new Error('down'));
    const { data, degraded } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    expect(degraded).toContain('udm');
    expect(data.gateway.status).toBe('offline');
  });

  it('marks metricbeat degraded when a host query fails', async () => {
    setupMocks();
    vi.spyOn(metricbeatClient, 'getCpuHistory').mockRejectedValue(new Error('es down'));
    const { degraded } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    expect(degraded).toContain('metricbeat');
  });

  it('reports the shortest uptime among online hosts', async () => {
    setupMocks();
    const { data } = await transformMetrics(emptyLabData(), mockLogger, docker, NOW);
    // t5610 3d 4h, hp7052 5d; the mac mini has no UDM uptime; petit-cochon is offline
    expect(data.cluster.uptimeDays).toBe(3);
    expect(data.cluster.uptimeHours).toBe(4);
  });
});
