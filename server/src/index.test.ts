import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import type { LAB_DATA, DOCKER_DATA, TOPOLOGY_DATA, STATUS_DATA, NETWORK_DATA } from '@homelab/shared';
import { registerRoutes } from './index.js';
import { getCachedData, clearCache } from './cache.js';
import { mcpClient } from './clients/mcp-client.js';

// Mock modules
vi.mock('./lab-data.js', () => ({
  emptyLabData: vi.fn(() => mockLabData),
}));

vi.mock('./cache.js');
vi.mock('./transformers/metrics-transformer.js');
vi.mock('./transformers/mcp-transformer.js');
vi.mock('./clients/mcp-client.js');

vi.mock('./config.js', () => ({
  config: {
    port: 3001,
    host: 'localhost',
    elastiflowUrl: 'http://elastiflow:9200',
    elastiflowUser: 'elastic',
    elastiflowPassword: 'secret',
    homelabDataMcpUrl: 'http://t5610:3220/mcp/',
    homelabDataMcpToken: 'test-bearer-token',
    logLevel: 'info',
  },
}));

const mockLabData: LAB_DATA = {
  cluster: {
    name: 'test-cluster',
    location: 'rack-01',
    domain: 'lab.local',
    hostsOnline: 3,
    hostsTotal: 4,
    uptimeDays: 127,
    uptimeHours: 4,
    lastSync: '2026-12-01T12:00:00.000Z',
  },
  servers: [],
  gateway: {
    isp: 'ISP',
    publicIp: '1.1.1.1',
    hostname: 'gw.lab.local',
    status: 'online',
    statusFor: '127d',
    asn: '12345',
    pingMs: 0,
    downMbps: 0,
    upMbps: 0,
    downHist: [],
    upHist: [],
    vpnPeers: 0,
    vpnPeersActive: 0,
  },
  containers: [],
};

const mockDockerData: DOCKER_DATA = {
  hosts: [],
};

const mockLogEntries = [
  {
    id: 'trace-1',
    timestamp: 1718000000000,
    level: 'INFO' as const,
    op: 'homelab-data',
    target: 'homelab-data',
    message: 'request handled',
  },
];

const mockStorageData = {
  filesystems: [
    { host: 't5610', mount: '/', usedPct: 42.5, usedBytes: 100, totalBytes: 200, freeBytes: 100 },
  ],
  degraded: [],
  source: 'real' as const,
};

const mockNetworkData: NETWORK_DATA = {
  subsystems: [],
  clients: { total: 0, wired: 0, wireless: 0, topTalkers: [], list: [] },
  gateway: { cpuPct: 0, memPct: 0 },
  ipsEvents: [],
  events: [],
};

const mockTopologyData: TOPOLOGY_DATA = {
  nodes: [],
  edges: [],
  generatedAt: '2026-12-01T12:00:00.000Z',
};

const mockStatusData: STATUS_DATA = {
  cpu: 45,
  ping: 25,
  downMbps: 500,
  upMbps: 100,
};

describe('Server Routes', () => {
  let fastify: ReturnType<typeof Fastify>;

  beforeEach(async () => {
    vi.clearAllMocks();
    clearCache();

    fastify = Fastify({ logger: false });
    await fastify.register(cors, {
      origin: ['http://localhost:5173', 'http://localhost:3000'],
      credentials: true,
    });

    // Register the actual routes from index.ts
    await registerRoutes(fastify);
  });

  afterEach(async () => {
    await fastify.close();
    vi.clearAllMocks();
  });

  describe('GET /api/status', () => {
    it('returns status data', async () => {
      vi.mocked(getCachedData).mockResolvedValue(mockStatusData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/status',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body)).toEqual(mockStatusData);
    });

    it('reads WAN throughput and ping from the UDM', async () => {
      vi.mocked(getCachedData).mockImplementation(async (_key, _ttl, fetcher) => fetcher());
      vi.mocked(mcpClient.callTool).mockResolvedValue({
        result: [{
          subsystem: 'wan',
          'rx_bytes-r': 62_500_000,
          'tx_bytes-r': 12_500_000,
          uptime_stats: { WAN: { latency_average: 12 } },
        }],
      });

      const response = await fastify.inject({ method: 'GET', url: '/api/status' });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.degraded).toEqual([]);
      expect(body.downMbps).toBe(500);
      expect(body.upMbps).toBe(100);
      expect(body.ping).toBe(12);
      expect(body).not.toHaveProperty('alertCount');
    });

    it('marks the UDM degraded when its health call fails', async () => {
      vi.mocked(getCachedData).mockImplementation(async (_key, _ttl, fetcher) => fetcher());
      vi.mocked(mcpClient.callTool).mockRejectedValue(new Error('unreachable'));

      const response = await fastify.inject({ method: 'GET', url: '/api/status' });

      const body = JSON.parse(response.body);
      expect(body.degraded).toEqual(['udm']);
      expect(body.downMbps).toBe(0);
    });

    it('returns 500 when cache fails', async () => {
      vi.mocked(getCachedData).mockRejectedValue(new Error('Cache error'));

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/status',
      });

      expect(response.statusCode).toBe(500);
      expect(JSON.parse(response.body)).toEqual({ error: 'Failed to fetch status' });
    });
  });

  describe('GET /api/cluster', () => {
    it('returns cluster data with status 200 when no degradation', async () => {
      const clusterData = { ...mockLabData, degraded: [] };
      vi.mocked(getCachedData).mockResolvedValue(clusterData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/cluster',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body).degraded).toEqual([]);
    });

    it('returns cluster data with status 206 when degraded', async () => {
      const clusterData = { ...mockLabData, degraded: ['udm'] };
      vi.mocked(getCachedData).mockResolvedValue(clusterData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/cluster',
      });

      expect(response.statusCode).toBe(206);
      expect(JSON.parse(response.body).degraded).toEqual(['udm']);
    });

    it('returns 500 when cache fails', async () => {
      vi.mocked(getCachedData).mockRejectedValue(new Error('Cache error'));

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/cluster',
      });

      expect(response.statusCode).toBe(500);
      expect(JSON.parse(response.body)).toEqual({ error: 'Failed to fetch cluster data' });
    });
  });

  describe('GET /api/docker', () => {
    it('returns docker data with status 200 when no degradation', async () => {
      const dockerData = { ...mockDockerData, degraded: [], source: 'real' };
      vi.mocked(getCachedData).mockResolvedValue(dockerData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/docker',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body).degraded).toEqual([]);
      expect(JSON.parse(response.body).source).toBe('real');
    });

    it('returns docker data with status 206 when degraded', async () => {
      const dockerData = { ...mockDockerData, degraded: ['docker'], source: 'mock' };
      vi.mocked(getCachedData).mockResolvedValue(dockerData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/docker',
      });

      expect(response.statusCode).toBe(206);
      expect(JSON.parse(response.body).degraded).toEqual(['docker']);
      expect(JSON.parse(response.body).source).toBe('mock');
    });
  });

  describe('GET /api/topology', () => {
    it('returns topology data with status 200 when no degradation', async () => {
      const topoData = { ...mockTopologyData, degraded: [], source: 'real' };
      vi.mocked(getCachedData).mockResolvedValue(topoData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/topology',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body).degraded).toEqual([]);
      expect(JSON.parse(response.body).source).toBe('real');
    });

    it('returns topology data with status 206 when degraded', async () => {
      const topoData = { ...mockTopologyData, degraded: ['topology'], source: 'mock' };
      vi.mocked(getCachedData).mockResolvedValue(topoData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/topology',
      });

      expect(response.statusCode).toBe(206);
      expect(JSON.parse(response.body).source).toBe('mock');
    });
  });

  describe('GET /api/applications', () => {
    it('returns applications with status 200 when no degradation', async () => {
      vi.mocked(getCachedData).mockResolvedValue({ applications: [], generatedAt: '', degraded: [], source: 'real' });
      const response = await fastify.inject({ method: 'GET', url: '/api/applications' });
      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body).source).toBe('real');
    });

    it('returns 206 when the manifest is missing', async () => {
      vi.mocked(getCachedData).mockResolvedValue({ applications: [], generatedAt: '', degraded: ['manifest'], source: 'unavailable' });
      const response = await fastify.inject({ method: 'GET', url: '/api/applications' });
      expect(response.statusCode).toBe(206);
    });

    it('returns 500 when cache fails', async () => {
      vi.mocked(getCachedData).mockRejectedValue(new Error('boom'));
      const response = await fastify.inject({ method: 'GET', url: '/api/applications' });
      expect(response.statusCode).toBe(500);
    });
  });

  describe('GET /api/network', () => {
    it('returns network data with status 200 when no degradation', async () => {
      const networkData = { ...mockNetworkData, degraded: [], source: 'real' as const };
      vi.mocked(getCachedData).mockResolvedValue(networkData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/network',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body).degraded).toEqual([]);
      expect(JSON.parse(response.body).source).toBe('real');
    });

    it('returns network data with status 206 when degraded', async () => {
      const networkData = { ...mockNetworkData, degraded: ['udm-health'], source: 'unavailable' as const };
      vi.mocked(getCachedData).mockResolvedValue(networkData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/network',
      });

      expect(response.statusCode).toBe(206);
      expect(JSON.parse(response.body).degraded).toEqual(['udm-health']);
      expect(JSON.parse(response.body).source).toBe('unavailable');
    });

    it('returns 500 when cache fails', async () => {
      vi.mocked(getCachedData).mockRejectedValue(new Error('Cache error'));

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/network',
      });

      expect(response.statusCode).toBe(500);
      expect(JSON.parse(response.body)).toEqual({ error: 'Failed to fetch network data' });
    });
  });

  describe('GET /api/alerts', () => {
    it('is gone: the homelab has no alert source since SigNoz was retired', async () => {
      const response = await fastify.inject({ method: 'GET', url: '/api/alerts' });
      expect(response.statusCode).toBe(404);
    });
  });

  describe('GET /api/logs', () => {
    it('returns log entries from the elasticsearch source', async () => {
      vi.mocked(getCachedData).mockResolvedValue({ entries: mockLogEntries, source: 'elasticsearch' });

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/logs',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.source).toBe('elasticsearch');
      expect(body.entries).toEqual(mockLogEntries);
    });

    it('returns empty entries with unavailable source on error', async () => {
      vi.mocked(getCachedData).mockRejectedValue(new Error('MCP down'));

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/logs',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body)).toEqual({ entries: [], source: 'unavailable' });
    });

    it('queries apm_query_logs and maps ISO timestamps to entries', async () => {
      vi.mocked(getCachedData).mockImplementation(async (_key, _ttl, fetcher) => fetcher());
      vi.mocked(mcpClient.callTool).mockResolvedValue({
        result: [
          {
            timestamp: '2026-11-30T23:27:31.095Z',
            severity: 'ERROR',
            service: 'phone-home-maps-mcp',
            body: 'upstream failed',
            trace_id: 'abc',
            span_id: 'def',
            event_name: null,
          },
        ],
      });

      const response = await fastify.inject({ method: 'GET', url: '/api/logs' });

      expect(mcpClient.callTool).toHaveBeenCalledWith('apm_query_logs', { limit: 100 });
      const body = JSON.parse(response.body);
      expect(body.source).toBe('elasticsearch');
      expect(body.entries).toEqual([
        {
          id: 'abc:def:2026-11-30T23:27:31.095Z',
          timestamp: Date.parse('2026-11-30T23:27:31.095Z'),
          level: 'ERROR',
          op: 'phone-home-maps-mcp',
          target: 'phone-home-maps-mcp',
          message: 'upstream failed',
        },
      ]);
    });

    it('returns unavailable when the MCP call fails', async () => {
      vi.mocked(getCachedData).mockImplementation(async (_key, _ttl, fetcher) => fetcher());
      vi.mocked(mcpClient.callTool).mockRejectedValue(new Error('unknown tool'));

      const response = await fastify.inject({ method: 'GET', url: '/api/logs' });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body)).toEqual({ entries: [], source: 'unavailable' });
    });

    it('uses a 10s cache TTL', async () => {
      vi.mocked(getCachedData).mockResolvedValue({ entries: [], source: 'elasticsearch' });

      await fastify.inject({ method: 'GET', url: '/api/logs' });

      expect(vi.mocked(getCachedData).mock.calls[0][1]).toBe(10);
    });
  });

  describe('GET /api/storage', () => {
    it('returns filesystems with status 200 when not degraded', async () => {
      vi.mocked(getCachedData).mockResolvedValue(mockStorageData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/storage',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.filesystems).toEqual(mockStorageData.filesystems);
      expect(body.source).toBe('real');
    });

    it('returns 206 when storage data is degraded', async () => {
      vi.mocked(getCachedData).mockResolvedValue({
        ...mockStorageData,
        degraded: ['metricbeat'],
      });

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/storage',
      });

      expect(response.statusCode).toBe(206);
      expect(JSON.parse(response.body).degraded).toEqual(['metricbeat']);
    });

    it('returns empty filesystems with unavailable source on error', async () => {
      vi.mocked(getCachedData).mockRejectedValue(new Error('metricbeat down'));

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/storage',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body)).toEqual({ filesystems: [], source: 'unavailable' });
    });

    it('uses a 30s cache TTL', async () => {
      vi.mocked(getCachedData).mockResolvedValue(mockStorageData);

      await fastify.inject({ method: 'GET', url: '/api/storage' });

      expect(vi.mocked(getCachedData).mock.calls[0][1]).toBe(30);
    });
  });

  describe('retired chat routes', () => {
    it.each([
      ['GET', '/api/threads'],
      ['POST', '/api/threads'],
      ['GET', '/api/threads/thread-1'],
      ['POST', '/api/chat/thread-1'],
    ] as const)('%s %s is gone (404)', async (method, url) => {
      const response = await fastify.inject({ method, url, payload: method === 'POST' ? {} : undefined });
      expect(response.statusCode).toBe(404);
    });
  });

  describe('GET /health', () => {
    it('returns 200 with ok status', async () => {
      const response = await fastify.inject({
        method: 'GET',
        url: '/health',
      });

      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body)).toEqual({ status: 'ok' });
    });
  });

  describe('Cache behavior', () => {
    it('passes correct cache TTL for status endpoint', async () => {
      vi.mocked(getCachedData).mockResolvedValue(mockStatusData);

      await fastify.inject({
        method: 'GET',
        url: '/api/status',
      });

      expect(vi.mocked(getCachedData).mock.calls[0][1]).toBe(2);
    });

    it('passes correct cache TTL for cluster endpoint', async () => {
      vi.mocked(getCachedData).mockResolvedValue({ ...mockLabData, degraded: [] });

      await fastify.inject({
        method: 'GET',
        url: '/api/cluster',
      });

      expect(vi.mocked(getCachedData).mock.calls[0][1]).toBe(10);
    });

    it('passes correct cache TTL for docker endpoint', async () => {
      vi.mocked(getCachedData).mockResolvedValue({ ...mockDockerData, degraded: [], source: 'real' });

      await fastify.inject({
        method: 'GET',
        url: '/api/docker',
      });

      expect(vi.mocked(getCachedData).mock.calls[0][1]).toBe(20);
    });

    it('passes correct cache TTL for network endpoint', async () => {
      vi.mocked(getCachedData).mockResolvedValue({ ...mockNetworkData, degraded: [], source: 'real' as const });

      await fastify.inject({
        method: 'GET',
        url: '/api/network',
      });

      expect(vi.mocked(getCachedData).mock.calls[0][1]).toBe(20);
    });
  });

  describe('Degradation signaling', () => {
    it('returns 206 when multiple services are degraded', async () => {
      const clusterData = {
        ...mockLabData,
        degraded: ['udm', 'metricbeat', 'elastiflow']
      };
      vi.mocked(getCachedData).mockResolvedValue(clusterData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/cluster',
      });

      expect(response.statusCode).toBe(206);
      expect(JSON.parse(response.body).degraded).toHaveLength(3);
    });

    it('returns 200 when no services are degraded', async () => {
      const clusterData = { ...mockLabData, degraded: [] };
      vi.mocked(getCachedData).mockResolvedValue(clusterData);

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/cluster',
      });

      expect(response.statusCode).toBe(200);
    });
  });
});
