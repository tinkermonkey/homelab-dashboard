import type { NETWORK_DATA, NetworkClient, IpsEvent } from '@homelab/shared';
import type { GraphEdgeData, GraphNodeData, RelationshipLink } from '@tinkermonkey/heimdall-ui';

// The LAN as the UDM Pro sees it, for the galaxy layout: the UDM at the
// centre, a body per wired or Wi-Fi network, each client orbiting its network
// sized by traffic. IPS detections add a second system, the internet, whose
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
export const trafficWeight = (bytes: number) => 1 + Math.log2(1 + bytes / 1e6);

const networkId = (c: NetworkClient) => `net:${c.isWired ? 'wired' : 'wifi'}:${c.network || 'unknown'}`;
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
  const hits = new Map<string, IpsEvent[]>();
  for (const e of data.ipsEvents) {
    const target = byIp.get(e.dstIp);
    const id = target ? clientId(target) : 'udm';
    hits.set(id, [...(hits.get(id) ?? []), e]);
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
        label: `${c.isWired ? 'Wired' : 'Wi-Fi'} · ${c.network || 'unknown'}`,
        description: `The ${c.network || 'unknown'} network, ${c.isWired ? 'wired' : 'Wi-Fi'} clients.`,
        metadata: {
          clients: String(members.length),
          traffic: fmtBytes(members.reduce((sum, o) => sum + o.bytesTx + o.bytesRx, 0)),
        },
      }, { domainColor: 'default' });
      contains('udm', netId);
    }

    const id = clientId(c);
    const bytes = c.bytesTx + c.bytesRx;
    const clientHits = hits.get(id) ?? [];
    add({
      id,
      kind: 'client',
      label: c.hostname,
      description: clientHits.length > 0
        ? `${clientHits.length} IPS detection${clientHits.length > 1 ? 's' : ''} against this client.`
        : `${c.isWired ? 'Wired' : 'Wi-Fi'} client on ${c.network || 'an unknown network'}.`,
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
      domainColor: clientHits.length > 0 ? 'climate' : 'life',
    });
    contains(netId, id);
  }

  if (data.ipsEvents.length > 0) {
    add({
      id: 'internet',
      kind: 'internet',
      label: 'Internet',
      description: 'Where the IPS detections came from.',
      metadata: { detections: String(data.ipsEvents.length) },
    }, { domainColor: 'default' });
    for (const e of data.ipsEvents) {
      const srcId = `src:${e.srcIp || 'unknown'}`;
      if (!details.has(srcId)) {
        // Events come newest first, so the first one from a source is its latest
        const fromSource = data.ipsEvents.filter(o => (o.srcIp || 'unknown') === (e.srcIp || 'unknown'));
        add({
          id: srcId,
          kind: 'source',
          label: e.srcIp || 'unknown source',
          description: e.message,
          metadata: { detections: String(fromSource.length), last: e.timestamp },
        }, { domainColor: 'climate', weight: 2 + fromSource.length });
        contains('internet', srcId);
      }

      const target = byIp.get(e.dstIp);
      const targetId = target ? clientId(target) : 'udm';
      const edgeId = `ips:${srcId}->${targetId}`;
      if (!edges.some(x => x.id === edgeId)) {
        const count = data.ipsEvents.filter(o => `src:${o.srcIp || 'unknown'}` === srcId && (byIp.get(o.dstIp) ? clientId(byIp.get(o.dstIp)!) : 'udm') === targetId).length;
        edges.push({
          id: edgeId,
          sourceId: srcId,
          targetId,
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
      predicate: ips ? (out ? `detected against${e.label ? ` · ${e.label}` : ''}` : `detection from${e.label ? ` · ${e.label}` : ''}`) : (out ? 'contains' : 'part of'),
      direction: out ? 'out' : 'in',
    }];
  });
}
