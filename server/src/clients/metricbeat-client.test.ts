import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MetricbeatClient } from './metricbeat-client.js';

const successAgg = (buckets: Array<{ key: number; value: number | null }>) => ({
  aggregations: {
    over_time: {
      buckets: buckets.map((b) => ({
        key: b.key,
        doc_count: 1,
        value: { value: b.value },
      })),
    },
  },
});

describe('MetricbeatClient', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('getCpuHistory', () => {
    it('returns percentage array from norm.pct values', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => successAgg([{ key: 1000, value: 0.25 }, { key: 2000, value: 0.5 }]),
      });

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      const result = await client.getCpuHistory('t5610');

      expect(result).toEqual([25, 50]);
    });

    it('keeps empty buckets as null so callers can tell no data from 0', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => successAgg([{ key: 1000, value: null }]),
      });

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      const result = await client.getCpuHistory('t5610');
      expect(result).toEqual([null]);
    });

    it('queries metricbeat-* index with cpu metricset', async () => {
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => successAgg([]),
      });
      global.fetch = fetchMock;

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      await client.getCpuHistory('t5610');

      const [url, opts] = fetchMock.mock.calls[0];
      expect(url).toContain('metricbeat-*');
      const body = JSON.parse(opts.body);
      expect(body.query.bool.must).toContainEqual({ match: { 'metricset.name': 'cpu' } });
      expect(body.query.bool.must).toContainEqual({ match: { 'host.name': 't5610' } });
      expect(body.aggs.over_time.aggs.value.avg.field).toBe('system.cpu.total.norm.pct');
    });

    it('sends Basic auth header', async () => {
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => successAgg([]),
      });
      global.fetch = fetchMock;

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'secret');
      await client.getCpuHistory('t5610');

      const [, opts] = fetchMock.mock.calls[0];
      expect(opts.headers['Authorization']).toMatch(/^Basic /);
    });

    it('throws on HTTP error', async () => {
      global.fetch = vi.fn().mockResolvedValue({ ok: false, status: 401, statusText: 'Unauthorized' });
      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      await expect(client.getCpuHistory('t5610')).rejects.toThrow(/HTTP 401/);
    });
  });

  describe('getMemoryHistory', () => {
    it('queries with memory metricset and correct field', async () => {
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => successAgg([{ key: 1000, value: 0.6 }]),
      });
      global.fetch = fetchMock;

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      const result = await client.getMemoryHistory('petit-cochon');

      const body = JSON.parse(fetchMock.mock.calls[0][1].body);
      expect(body.query.bool.must).toContainEqual({ match: { 'metricset.name': 'memory' } });
      expect(body.aggs.over_time.aggs.value.avg.field).toBe('system.memory.actual.used.pct');
      expect(result).toEqual([60]);
    });
  });

  describe('getDiskHistory', () => {
    it('queries with filesystem metricset and mount_point filter', async () => {
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => successAgg([{ key: 1000, value: 0.45 }]),
      });
      global.fetch = fetchMock;

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      await client.getDiskHistory('hp7052');

      const body = JSON.parse(fetchMock.mock.calls[0][1].body);
      expect(body.query.bool.must).toContainEqual({ match: { 'metricset.name': 'filesystem' } });
      expect(body.query.bool.must).toContainEqual({ match: { 'system.filesystem.mount_point': '/' } });
      expect(body.aggs.over_time.aggs.value.avg.field).toBe('system.filesystem.used.pct');
    });
  });

  describe('getLoadAverage', () => {
    it('returns formatted load string from latest doc', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          hits: {
            hits: [{
              _source: {
                system: { load: { '1': 1.5, '5': 1.2, '15': 0.9 } },
              },
            }],
          },
        }),
      });

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      const result = await client.getLoadAverage('t5610');
      expect(result).toBe('1.5 / 1.2 / 0.9');
    });

    it('throws when no data returned', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ hits: { hits: [] } }),
      });

      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      await expect(client.getLoadAverage('t5610')).rejects.toThrow(/No load data/);
    });
  });

  describe('getHostSnapshot', () => {
    it('returns the newest sample with memory, LAN IP and a short OS name', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          hits: { hits: [{ _source: {
            '@timestamp': '2026-12-01T17:32:48.554Z',
            host: { ip: ['fe80::1', '100.104.222.123', '192.168.4.74'], os: { name: 'Ubuntu', version: '24.04.5 LTS (Noble Numbat)' } },
            system: { memory: { total: 100, actual: { used: { bytes: 40, pct: 0.4 } } } },
          } }] },
        }),
      });
      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      expect(await client.getHostSnapshot('t5610')).toEqual({
        timestamp: '2026-12-01T17:32:48.554Z',
        memTotalBytes: 100,
        memUsedBytes: 40,
        lanIp: '192.168.4.74',
        os: 'Ubuntu 24.04',
      });
    });

    it('returns null for a host that has never reported', async () => {
      global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ hits: { hits: [] } }) });
      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      expect(await client.getHostSnapshot('nope')).toBeNull();
    });
  });

  describe('getInterfaceRates', () => {
    const bucket = (key: string, seconds: number, inBytes: number, outBytes: number) => ({
      key,
      first: { value: 0 },
      last: { value: seconds * 1000 },
      inMin: { value: 0 }, inMax: { value: inBytes },
      outMin: { value: 0 }, outMax: { value: outBytes },
    });

    it('turns counter deltas into Mbps and leaves out loopback, veth and macOS virtual interfaces', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ aggregations: { ifaces: { buckets: [
          bucket('enp0s25', 100, 125_000_000, 12_500_000),
          bucket('tailscale0', 100, 0, 0),
          bucket('lo', 100, 999, 999),
          bucket('veth0d5a516', 100, 999, 999),
          bucket('utun3', 100, 999, 999),
          bucket('awdl0', 100, 999, 999),
        ] } } }),
      });
      const client = new MetricbeatClient('http://es:9200', 'elastic', 'pass');
      expect(await client.getInterfaceRates('t5610')).toEqual([
        { name: 'enp0s25', inMbps: 10, outMbps: 1 },
        { name: 'tailscale0', inMbps: 0, outMbps: 0 },
      ]);
    });
  });
});
