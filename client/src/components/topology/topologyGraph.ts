import type { TopologyEdge, TopologyNode, TOPOLOGY_DATA } from '@homelab/shared';

type Graph = Pick<TOPOLOGY_DATA, 'nodes' | 'edges'>;
import { TOPOLOGY_LAYERS } from '@homelab/shared';
import type { BuildLayeredIndexOptions, GraphEdgeData, GraphNodeData, RelationshipLink } from '@tinkermonkey/heimdall-ui';

// Lane titles, outside in: how traffic reaches the homelab and where it goes.
export const LAYER_LABELS: Record<string, string> = {
  internet: 'Internet',
  edge: 'Edge · Cloudflare, Tailscale',
  gateway: 'Gateway · UDM Pro',
  interface: 'Interfaces',
  host: 'Hosts',
  app: 'Apps',
  external: 'Reaches · last 24 h',
};

export const LAYERING: BuildLayeredIndexOptions = {
  layerBy: 'layer',
  layers: TOPOLOGY_LAYERS.map(id => ({ id, label: LAYER_LABELS[id] })),
  linkCategoryBy: 'category',
  categoryOrder: ['wan', 'tunnel', 'tailnet', 'route', 'link', 'attach', 'runs', 'traffic'],
};

const KIND_BADGE: Record<TopologyNode['kind'], string> = {
  internet: 'NET',
  cloudflare: 'CF',
  tailscale: 'TS',
  gateway: 'GW',
  interface: 'IF',
  host: 'H',
  app: 'C',
  destination: 'AS',
};

// Edge width: 0-100 maps to 1-8 px on a square-root curve in GraphCanvas;
// 100 Mbps or more draws at full width.
export function edgeWeight(e: TopologyEdge): number | undefined {
  if (e.mbps != null) return Math.min(100, e.mbps);
  if (e.bytes != null) return Math.min(100, e.bytes / 1e6); // 100 MB a day = full width
  return undefined;
}

export function toGraph(data: Graph): { nodes: GraphNodeData[]; edges: GraphEdgeData[] } {
  const nodes = data.nodes.map((n): GraphNodeData => ({
    id: n.id,
    label: n.label,
    kind: KIND_BADGE[n.kind],
    attributes: { layer: n.layer, status: n.status, description: n.description ?? '' },
  }));
  const edges = data.edges.map((e): GraphEdgeData => ({
    id: e.id,
    sourceId: e.source,
    targetId: e.target,
    label: e.label,
    weight: edgeWeight(e),
    variant: e.mbps != null && e.mbps >= 50 ? 'hot' : 'default',
    attributes: { category: e.kind },
  }));
  return { nodes, edges };
}

const PREDICATE: Record<TopologyEdge['kind'], [string, string]> = {
  // [outgoing, incoming]
  wan: ['connects', 'reached from'],
  tunnel: ['tunnels to', 'tunnel from'],
  tailnet: ['reaches', 'on tailnet'],
  route: ['routes to', 'routed from'],
  link: ['links', 'linked from'],
  attach: ['interface of', 'interface'],
  runs: ['runs', 'runs on'],
  traffic: ['sends to', 'traffic from'],
};

export function relationshipsOf(data: Graph, nodeId: string): RelationshipLink[] {
  const byId = new Map(data.nodes.map(n => [n.id, n]));
  return data.edges.flatMap((e): RelationshipLink[] => {
    const out = e.source === nodeId;
    if (!out && e.target !== nodeId) return [];
    const other = byId.get(out ? e.target : e.source);
    if (!other) return [];
    const [outVerb, inVerb] = PREDICATE[e.kind];
    const detail = e.label ? ` · ${e.label}` : '';
    return [{
      id: e.id,
      target: other.id,
      targetTitle: other.label,
      predicate: `${out ? outVerb : inVerb}${detail}`,
      direction: out ? 'out' : 'in',
    }];
  });
}
