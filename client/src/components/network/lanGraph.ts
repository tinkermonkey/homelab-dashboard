import type { NETWORK_DATA, NetworkClient } from '@homelab/shared';
import type { GraphEdgeData, GraphNodeData, RelationshipLink } from '@tinkermonkey/heimdall-ui';
import { timeAgo } from '../../utils/time';

// The LAN as the UDM Pro sees it, for the galaxy layout: the UDM at the
// centre, a body for the wired LAN and one per Wi-Fi network (SSID: hoth,
// tatooine), each client orbiting its network sized by traffic. IPS detections add a second system, the internet, whose
// satellites are the sources, with an edge to the client (or the UDM) each hit.

export type LanNodeKind = 'gateway' | 'network' | 'client' | 'internet' | 'source';

export interface LanNode {
  id: string;
  kind: LanNodeKind;
  label: string;
  description: string;
  metadata: Record<string, string>;
}

export interface LanGraph {
  nodes: GraphNodeData[];
  edges: GraphEdgeData[];
  // Inspector details by node id
  details: Map<string, LanNode>;
}

const KIND_BADGE: Record<LanNodeKind, string> = {
  gateway: 'GW',
  network: 'NET',
  client: 'C',
  internet: 'WAN',
  source: 'IP',
};

export const isStructural = (e: GraphEdgeData) => e.attributes?.rel === 'contains';

export function fmtBytes(b: number): string {
  if (b >= 1e9) return `${(b / 1e9).toFixed(1)} GB`;
  if (b >= 1e6) return `${(b / 1e6).toFixed(1)} MB`;
  return `${Math.round(b / 1e3)} kB`;
}

function fmtUptime(s: number): string {
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  return d > 0 ? `${d}d ${h}h` : `${h}h ${Math.floor((s % 3600) / 60)}m`;
}

// Body area for a client. Traffic spans five orders of magnitude (a sensor's
// kilobytes to a laptop's tens of gigabytes), so it is log-scaled: 1 below a
// megabyte, +1 for each doubling above it.
// Rounded to half steps, so a client's size (and the layout) only changes
// when its traffic grows by a good margin, not on every poll.
export const trafficWeight = (bytes: number) => Math.round((1 + Math.log2(1 + bytes / 1e6)) * 2) / 2;

// What the layout depends on: which nodes and edges there are, their weights,
// colours and labels. Byte counters move on every poll; this mostly doesn't.
export function layoutKey(graph: Pick<LanGraph, 'nodes' | 'edges'>): string {
  return [
    ...graph.nodes.map(n => `${n.id}|${n.weight ?? ''}|${n.domainColor ?? ''}|${n.label}`),
    ...graph.edges.map(e => `${e.id}|${e.label ?? ''}`),
  ].join('\n');
}

// A wireless client's network is its SSID; the UDM's own network field is the
// LAN (VLAN) and is "Default" for every client on a flat LAN.
const networkName = (c: NetworkClient) => (c.isWired ? c.network : c.essid || c.network) || 'unknown';
const networkId = (c: NetworkClient) => `net:${c.isWired ? 'wired' : 'wifi'}:${networkName(c)}`;
const clientId = (c: NetworkClient) => `client:${c.mac || c.ip || c.hostname}`;

export function toLanGraph(data: Pick<NETWORK_DATA, 'clients' | 'ipsEvents' | 'gateway' | 'subsystems'>): LanGraph {
  const nodes: GraphNodeData[] = [];
  const edges: GraphEdgeData[] = [];
  const details = new Map<string, LanNode>();
  const add = (n: LanNode, extra: Partial<GraphNodeData> = {}) => {
    if (details.has(n.id)) return;
    details.set(n.id, n);
    nodes.push({ id: n.id, label: n.label, kind: KIND_BADGE[n.kind], attributes: { kind: n.kind }, ...extra });
  };
  const contains = (source: string, target: string) =>
    edges.push({ id: `contains:${source}->${target}`, sourceId: source, targetId: target, attributes: { rel: 'contains' } });

  const clients = data.clients.list;
  const byIp = new Map(clients.filter(c => c.ip).map(c => [c.ip, c]));
  // Each end of a detection is a known client, or an outside address hung off
  // the internet. A detection with no destination lands on the UDM. Inbound
  // attacks run outside → client; a client calling a bad host runs client → outside.
  const endpoint = (ip: string, missing: string) => {
    if (!ip) return missing;
    const c = byIp.get(ip);
    return c ? clientId(c) : `ext:${ip}`;
  };
  const ends = data.ipsEvents.map(e => ({ e, from: endpoint(e.srcIp, 'ext:unknown'), to: endpoint(e.dstIp, 'udm') }));
  const hits = new Map<string, number>();
  for (const { from, to } of ends) {
    for (const id of [from, to]) if (!id.startsWith('ext:')) hits.set(id, (hits.get(id) ?? 0) + 1);
  }

  add({
    id: 'udm',
    kind: 'gateway',
    label: 'UDM Pro',
    description: 'The UniFi Dream Machine Pro: router, firewall and IPS for every LAN client.',
    metadata: {
      clients: String(data.clients.total),
      wired: String(data.clients.wired),
      'wi-fi': String(data.clients.wireless),
      cpu: `${data.gateway.cpuPct}%`,
      mem: `${data.gateway.memPct}%`,
      ...Object.fromEntries(data.subsystems.map(s => [s.id, s.status])),
    },
  }, { domainColor: hits.has('udm') ? 'climate' : 'software' });

  for (const c of clients) {
    const netId = networkId(c);
    if (!details.has(netId)) {
      const members = clients.filter(o => networkId(o) === netId);
      add({
        id: netId,
        kind: 'network',
        label: `${c.isWired ? 'Wired' : 'Wi-Fi'} · ${networkName(c)}`,
        description: c.isWired
          ? `Wired clients on the ${networkName(c)} network.`
          : `Clients on the ${networkName(c)} Wi-Fi network.`,
        metadata: {
          clients: String(members.length),
          traffic: fmtBytes(members.reduce((sum, o) => sum + o.bytesTx + o.bytesRx, 0)),
        },
      }, { domainColor: 'default' });
      contains('udm', netId);
    }

    const id = clientId(c);
    const bytes = c.bytesTx + c.bytesRx;
    const clientHits = hits.get(id) ?? 0;
    add({
      id,
      kind: 'client',
      label: c.hostname,
      description: clientHits > 0
        ? `In ${clientHits} IPS detection${clientHits > 1 ? 's' : ''}.`
        : c.isWired
          ? `Wired client on ${networkName(c)}.`
          : `Wi-Fi client on ${networkName(c)}.`,
      metadata: {
        ip: c.ip || '—',
        mac: c.mac || '—',
        'sent': fmtBytes(c.bytesTx),
        'received': fmtBytes(c.bytesRx),
        connected: fmtUptime(c.uptimeS),
        ...(c.signalDbm != null ? { signal: `${c.signalDbm} dBm` } : {}),
        ...(c.apMac ? { ap: c.apMac } : {}),
      },
    }, {
      weight: trafficWeight(bytes),
      domainColor: clientHits > 0 ? 'climate' : 'life',
    });
    contains(netId, id);
  }

  if (ends.length > 0) {
    add({
      id: 'internet',
      kind: 'internet',
      label: 'Internet',
      description: 'The outside addresses in the IPS detections.',
      metadata: { detections: String(ends.length) },
    }, { domainColor: 'default' });
    // Events come newest first, so the first one an address is in is its latest
    for (const { e, from, to } of ends) {
      for (const id of [from, to]) {
        if (!id.startsWith('ext:') || details.has(id)) continue;
        const ip = id.slice(4);
        const count = ends.filter(o => o.from === id || o.to === id).length;
        add({
          id,
          kind: 'source',
          label: ip === 'unknown' ? 'unknown address' : ip,
          description: e.message,
          metadata: { detections: String(count), last: timeAgo(e.timestamp) },
        }, { domainColor: 'climate', weight: 2 + count });
        contains('internet', id);
      }
      const edgeId = `ips:${from}->${to}`;
      if (!edges.some(x => x.id === edgeId)) {
        const count = ends.filter(o => o.from === from && o.to === to).length;
        edges.push({
          id: edgeId,
          sourceId: from,
          targetId: to,
          label: count > 1 ? `IPS ×${count}` : 'IPS',
          variant: 'hot',
          attributes: { rel: 'ips' },
        });
      }
    }
  }

  return { nodes, edges, details };
}

export function lanRelationships(graph: LanGraph, nodeId: string): RelationshipLink[] {
  return graph.edges.flatMap((e): RelationshipLink[] => {
    const out = e.sourceId === nodeId;
    if (!out && e.targetId !== nodeId) return [];
    const otherId = out ? e.targetId : e.sourceId;
    const other = graph.details.get(otherId);
    if (!other) return [];
    const ips = e.attributes?.rel === 'ips';
    return [{
      id: e.id,
      target: otherId,
      targetTitle: other.label,
      predicate: ips ? `${out ? 'IPS detection to' : 'IPS detection from'}${e.label && e.label !== 'IPS' ? ` · ${e.label.replace('IPS ', '')}` : ''}` : (out ? 'contains' : 'part of'),
      direction: out ? 'out' : 'in',
    }];
  });
}
