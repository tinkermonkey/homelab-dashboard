import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { transformNetworkData, toIso } from './network-transformer.js';
import { mcpClient } from '../clients/mcp-client.js';
import type { FastifyBaseLogger } from 'fastify';

vi.mock('../clients/mcp-client.js');

describe('transformNetworkData', () => {
  const mockLogger = {
    error: vi.fn(),
    warn: vi.fn(),
    info: vi.fn(),
    debug: vi.fn(),
    fatal: vi.fn(),
    trace: vi.fn(),
    silent: vi.fn(),
  } as unknown as FastifyBaseLogger;

  const healthResponse = {
    result: [
      {
        subsystem: 'wan',
        status: 'ok',
        wan_ip: '172.20.203.8',
        isp_name: 'FirstLight Fiber',
        asn: 27382,
        gw_name: 'A Bigger Dream',
        uptime_stats: { WAN: { latency_average: 4 } },
        num_sta: 38,
        'gw_system-stats': { cpu: '28.8', mem: '75.2', uptime: '148314' },
      },
      {
        subsystem: 'wlan',
        status: 'error',
        num_user: 32,
        num_iot: 2,
        num_ap: 4,
        num_disconnected: 2,
      },
      {
        subsystem: 'lan',
        status: 'error',
        num_user: 6,
        num_sw: 5,
        num_disconnected: 3,
      },
      {
        subsystem: 'vpn',
        status: 'ok',
        remote_user_num_active: 2,
        remote_user_num_inactive: 1,
      },
      {
        subsystem: 'www',
        status: 'ok',
        latency: 12,
      },
    ],
  };

  const clientsResponse = {
    result: [
      { hostname: 't5610', ip: '192.168.0.117', mac: 'aa:bb:cc:dd:ee:01', network: 'Default', is_wired: true, bytes_tx: 1000000, bytes_rx: 500000, uptime_s: 148314, ap_mac: null },
      { hostname: 'petit-cochon', ip: '192.168.0.245', mac: 'aa:bb:cc:dd:ee:02', network: 'Default', is_wired: true, bytes_tx: 500000, bytes_rx: 250000, uptime_s: 86400, ap_mac: null },
      { hostname: 'iphone', ip: '192.168.0.55', mac: 'aa:bb:cc:dd:ee:03', network: 'IoT', is_wired: false, signal_dbm: -62, bytes_tx: 2000000, bytes_rx: 1000000, uptime_s: 3600, essid: 'tatooine', ap_mac: 'f0:9f:c2:00:00:01' },
    ],
  };

  const ipsResponse = {
    result: [
      // udm_get_ips_events: the v2 alert stream, epoch-ms timestamps
      { timestamp: 1779580800000, message: 'Port scan detected', severity: 'medium', src_ip: '1.2.3.4', dst_ip: '192.168.0.1', device: 'A Bigger Dream', key: 'THREAT_DETECTED', status: 'OPEN' },
      { timestamp: 1779580860000, message: 'Known bad actor', severity: 'high', src_ip: '5.6.7.8', dst_ip: '192.168.0.117', device: 'A Bigger Dream', key: 'THREAT_BLOCKED', status: 'OPEN' },
    ],
  };

  const eventsResponse = {
    result: [
      { timestamp: 1779584400000, category: 'UNIFI_DEVICES', subcategory: 'x', key: 'DEVICE_CONNECTED', severity: 'info', message: 'AP reconnected: hallway-ap', status: 'OPEN' },
      { timestamp: 1779584700000, category: 'CLIENT_DEVICES', subcategory: 'y', key: 'CLIENT_DISCONNECTED_WIRELESS', severity: 'info', message: 'Client disconnected: ipad', status: 'OPEN' },
    ],
  };

  function setupAllMocks() {
    vi.mocked(mcpClient.callTool).mockImplementation(async (tool) => {
      if (tool === 'udm_get_network_health') return healthResponse;
      if (tool === 'udm_get_connected_clients') return clientsResponse;
      if (tool === 'udm_get_ips_events') return ipsResponse;
      if (tool === 'udm_get_events') return eventsResponse;
      return {};
    });
  }

  beforeEach(() => { vi.clearAllMocks(); });
  afterEach(() => { vi.clearAllMocks(); });

  it('returns no degraded sources when all calls succeed', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    expect(result.degraded).toEqual([]);
  });

  it('builds subsystems in canonical order: wan, wlan, lan, vpn, www', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    expect(result.data.subsystems.map(s => s.id)).toEqual(['wan', 'wlan', 'lan', 'vpn', 'www']);
  });

  it('maps WAN subsystem latency and client count', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    const wan = result.data.subsystems.find(s => s.id === 'wan')!;
    expect(wan.status).toBe('ok');
    expect(wan.latencyMs).toBe(4);
    expect(wan.clientCount).toBe(38);
    expect(wan.details).toContain('FirstLight Fiber');
  });

  it('maps WLAN subsystem with error status and disconnected count', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    const wlan = result.data.subsystems.find(s => s.id === 'wlan')!;
    expect(wlan.status).toBe('error');
    expect(wlan.clientCount).toBe(32);
    expect(wlan.details).toContain('2 APs down');
  });

  it('maps LAN subsystem with error status and disconnected switches', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    const lan = result.data.subsystems.find(s => s.id === 'lan')!;
    expect(lan.status).toBe('error');
    expect(lan.details).toContain('3 switches down');
  });

  it('maps VPN active and total peer counts', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    const vpn = result.data.subsystems.find(s => s.id === 'vpn')!;
    expect(vpn.clientCount).toBe(3); // 2 active + 1 inactive
    expect(vpn.details).toContain('2 active');
  });

  it('maps WWW latency', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    const www = result.data.subsystems.find(s => s.id === 'www')!;
    expect(www.latencyMs).toBe(12);
  });

  it('extracts gateway CPU and mem from the wan subsystem\'s gw_system-stats', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    expect(result.data.gateway.cpuPct).toBe(28.8);
    expect(result.data.gateway.memPct).toBe(75.2);
  });

  it('counts total, wired, and wireless clients', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    expect(result.data.clients.total).toBe(3);
    expect(result.data.clients.wired).toBe(2);
    expect(result.data.clients.wireless).toBe(1);
  });

  it('sorts top talkers by total bytes descending', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    // iphone has 3MB total vs t5610's 1.5MB
    expect(result.data.clients.topTalkers[0].hostname).toBe('iphone');
    expect(result.data.clients.topTalkers[1].hostname).toBe('t5610');
  });

  it('lists every client busiest first, with its network and AP', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    expect(result.data.clients.list.map(c => c.hostname)).toEqual(['iphone', 't5610', 'petit-cochon']);
    expect(result.data.clients.list[0]).toMatchObject({ network: 'IoT', essid: 'tatooine', apMac: 'f0:9f:c2:00:00:01', isWired: false });
    expect(result.data.clients.list[1].apMac).toBeUndefined();
    expect(result.data.clients.list[1].essid).toBeUndefined();
  });

  it('reads IPS detections as the tool returns them', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    expect(result.data.ipsEvents).toHaveLength(2);
    const [scan, bad] = result.data.ipsEvents;
    expect(scan).toMatchObject({
      timestamp: '2026-05-24T00:00:00.000Z',
      severity: 'warning', // medium
      category: 'THREAT_DETECTED',
      srcIp: '1.2.3.4',
      dstIp: '192.168.0.1',
      message: 'Port scan detected',
    });
    expect(bad.severity).toBe('critical'); // high
    // Stable ids, so React keys don't churn between polls
    const again = await transformNetworkData(mockLogger);
    expect(again.data.ipsEvents.map(e => e.id)).toEqual(result.data.ipsEvents.map(e => e.id));
  });

  it('reads network events as the tool returns them', async () => {
    setupAllMocks();
    const result = await transformNetworkData(mockLogger);
    const [connected, disconnected] = result.data.events;
    expect(connected).toMatchObject({
      type: 'create',
      subject: 'AP reconnected: hallway-ap',
      category: 'UNIFI_DEVICES',
      timestamp: '2026-05-24T01:00:00.000Z',
    });
    expect(disconnected.type).toBe('delete');
  });

  it('degrades udm-health independently when health call fails', async () => {
    setupAllMocks();
    vi.mocked(mcpClient.callTool).mockImplementation(async (tool) => {
      if (tool === 'udm_get_network_health') throw new Error('timeout');
      if (tool === 'udm_get_connected_clients') return clientsResponse;
      if (tool === 'udm_get_ips_events') return ipsResponse;
      if (tool === 'udm_get_events') return eventsResponse;
      return {};
    });
    const result = await transformNetworkData(mockLogger);
    expect(result.degraded).toContain('udm-health');
    expect(result.degraded).not.toContain('udm-clients');
    // Clients still populated
    expect(result.data.clients.total).toBe(3);
    // Subsystems empty
    expect(result.data.subsystems).toEqual([]);
  });

  it('degrades udm-ips gracefully when the IPS call fails', async () => {
    setupAllMocks();
    vi.mocked(mcpClient.callTool).mockImplementation(async (tool) => {
      if (tool === 'udm_get_ips_events') throw new Error('HTTP 404');
      if (tool === 'udm_get_network_health') return healthResponse;
      if (tool === 'udm_get_connected_clients') return clientsResponse;
      if (tool === 'udm_get_events') return eventsResponse;
      return {};
    });
    const result = await transformNetworkData(mockLogger);
    expect(result.degraded).toContain('udm-ips');
    expect(result.data.ipsEvents).toEqual([]);
    // Other data still present
    expect(result.data.subsystems).toHaveLength(5);
  });

  it('returns empty ipsEvents and events arrays when both fail', async () => {
    setupAllMocks();
    vi.mocked(mcpClient.callTool).mockImplementation(async (tool) => {
      if (tool === 'udm_get_ips_events') throw new Error('404');
      if (tool === 'udm_get_events') throw new Error('404');
      if (tool === 'udm_get_network_health') return healthResponse;
      if (tool === 'udm_get_connected_clients') return clientsResponse;
      return {};
    });
    const result = await transformNetworkData(mockLogger);
    expect(result.data.ipsEvents).toEqual([]);
    expect(result.data.events).toEqual([]);
    expect(result.degraded).toContain('udm-ips');
    expect(result.degraded).toContain('udm-events');
  });

  it('reads null fields the tools return for wired and IP-less clients and events', async () => {
    vi.mocked(mcpClient.callTool).mockImplementation(async (tool) => {
      if (tool === 'udm_get_connected_clients') return { result: [
        { hostname: null, ip: null, mac: 'aa:bb:cc:dd:ee:09', network: null, is_wired: true, signal_dbm: null, bytes_tx: null, bytes_rx: null, uptime_s: null, ap_mac: null },
      ] };
      if (tool === 'udm_get_ips_events') return { result: [
        { timestamp: null, message: null, severity: null, src_ip: null, dst_ip: null, device: null, key: null, status: null },
      ] };
      if (tool === 'udm_get_events') return { result: [] };
      return { result: [] };
    });
    const result = await transformNetworkData(mockLogger);
    expect(result.data.clients.list[0]).toMatchObject({ hostname: 'Unknown', ip: '', bytesTx: 0, network: undefined, apMac: undefined });
    expect(result.data.clients.list[0].signalDbm == null).toBe(true);
    expect(result.data.ipsEvents[0]).toMatchObject({ timestamp: '', severity: 'info', srcIp: '', dstIp: '', message: '' });
  });
});

describe('toIso', () => {
  it('reads epoch milliseconds, epoch seconds and ISO strings', () => {
    expect(toIso(1779580800000)).toBe('2026-05-24T00:00:00.000Z');
    expect(toIso(1779580800)).toBe('2026-05-24T00:00:00.000Z');
    expect(toIso('2026-05-24T00:00:00Z')).toBe('2026-05-24T00:00:00.000Z');
  });

  it('gives an empty string for a missing or unreadable time', () => {
    expect(toIso(undefined)).toBe('');
    expect(toIso('')).toBe('');
    expect(toIso('not a date')).toBe('');
  });
});
