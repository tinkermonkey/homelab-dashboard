import { describe, it, expect } from 'vitest';
import type { IpsEvent, NETWORK_DATA, NetworkClient } from '@homelab/shared';
import { isStructural, lanRelationships, toLanGraph, trafficWeight } from './lanGraph';

const client = (hostname: string, over: Partial<NetworkClient> = {}): NetworkClient => ({
  hostname, ip: '', mac: `mac-${hostname}`, isWired: true, bytesTx: 0, bytesRx: 0, uptimeS: 3600, network: 'Default', ...over,
});

const ips = (srcIp: string, dstIp: string): IpsEvent => ({
  id: `${srcIp}->${dstIp}`, timestamp: '2026-12-01T12:00:00.000Z', severity: 'critical', category: 'THREAT_BLOCKED', srcIp, dstIp, message: 'Known bad actor',
});

function data(clients: NetworkClient[], ipsEvents: IpsEvent[] = []): Pick<NETWORK_DATA, 'clients' | 'ipsEvents' | 'gateway' | 'subsystems'> {
  return {
    clients: {
      total: clients.length,
      wired: clients.filter(c => c.isWired).length,
      wireless: clients.filter(c => !c.isWired).length,
      topTalkers: clients.slice(0, 10),
      list: clients,
    },
    ipsEvents,
    gateway: { cpuPct: 12, memPct: 60 },
    subsystems: [],
  };
}

describe('toLanGraph', () => {
  const t5610 = client('t5610', { ip: '192.168.4.74', bytesTx: 30e6, bytesRx: 10e6 });
  const phone = client('phone', { ip: '192.168.0.55', isWired: false, network: 'IoT', bytesTx: 1e6, bytesRx: 1e6, signalDbm: -60 });

  it('groups clients by network under the UDM and weights them by traffic', () => {
    const g = toLanGraph(data([t5610, phone]));
    const structural = g.edges.filter(isStructural).map(e => `${e.sourceId} > ${e.targetId}`);
    expect(structural).toEqual([
      'udm > net:wired:Default',
      'net:wired:Default > client:mac-t5610',
      'udm > net:wifi:IoT',
      'net:wifi:IoT > client:mac-phone',
    ]);
    // 40 MB of traffic, log-scaled: 1 + log2(41)
    expect(g.nodes.find(n => n.id === 'client:mac-t5610')?.weight).toBeCloseTo(1 + Math.log2(41));
    expect(trafficWeight(0)).toBe(1);
    expect(g.nodes.find(n => n.id === 'net:wifi:IoT')?.label).toBe('Wi-Fi · IoT');
    expect(g.details.get('client:mac-phone')?.metadata.signal).toBe('-60 dBm');
    // No detections, no internet system
    expect(g.nodes.some(n => n.id === 'internet')).toBe(false);
  });

  it('draws an IPS detection to the client it hit', () => {
    const g = toLanGraph(data([t5610, phone], [ips('5.6.7.8', '192.168.4.74'), ips('5.6.7.8', '192.168.4.74'), ips('1.2.3.4', '10.9.9.9')]));
    expect(g.edges.find(e => e.id === 'ips:src:5.6.7.8->client:mac-t5610')).toMatchObject({ label: 'IPS ×2', variant: 'hot' });
    // An unknown target lands on the UDM
    expect(g.edges.find(e => e.id === 'ips:src:1.2.3.4->udm')).toBeDefined();
    expect(g.edges.find(e => e.id === 'contains:internet->src:5.6.7.8')).toBeDefined();
    expect(g.nodes.find(n => n.id === 'client:mac-t5610')?.domainColor).toBe('climate');
    expect(g.nodes.find(n => n.id === 'client:mac-phone')?.domainColor).toBe('life');
    expect(lanRelationships(g, 'client:mac-t5610').map(r => r.predicate)).toContain('detection from · IPS ×2');
  });

  it('gives every node and edge a unique id', () => {
    const g = toLanGraph(data([t5610, phone], [ips('5.6.7.8', '192.168.4.74')]));
    expect(new Set(g.nodes.map(n => n.id)).size).toBe(g.nodes.length);
    expect(new Set(g.edges.map(e => e.id)).size).toBe(g.edges.length);
    // Two detections from one source make one source node and one containment edge
    const twice = toLanGraph(data([t5610], [ips('5.6.7.8', '192.168.4.74'), ips('5.6.7.8', '10.0.0.1')]));
    expect(new Set(twice.edges.map(e => e.id)).size).toBe(twice.edges.length);
  });
});
