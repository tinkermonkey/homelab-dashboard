import { describe, it, expect } from 'vitest';
import type { TOPOLOGY_DATA } from '@homelab/shared';
import { edgeWeight, relationshipsOf, toGraph } from './topologyGraph';

const data: TOPOLOGY_DATA = {
  generatedAt: '2026-12-01T12:00:00Z',
  nodes: [
    { id: 'gateway', label: 'UDM', kind: 'gateway', layer: 'gateway', status: 'ok', metadata: {} },
    { id: 'host:t5610', label: 't5610', kind: 'host', layer: 'host', status: 'ok', metadata: {} },
    { id: 'container:t5610/kibana', label: 'kibana', kind: 'container', layer: 'container', status: 'err', metadata: {} },
  ],
  edges: [
    { id: 'link:gateway->host:t5610', source: 'gateway', target: 'host:t5610', kind: 'link', mbps: 80, label: '80 Mbps' },
    { id: 'runs:host:t5610->container:t5610/kibana', source: 'host:t5610', target: 'container:t5610/kibana', kind: 'runs' },
  ],
};

describe('toGraph', () => {
  it('puts the layer and status on node attributes and the kind on edge attributes', () => {
    const { nodes, edges } = toGraph(data);
    expect(nodes[1]).toMatchObject({ id: 'host:t5610', kind: 'H', attributes: { layer: 'host', status: 'ok' } });
    expect(edges[0]).toMatchObject({ sourceId: 'gateway', targetId: 'host:t5610', weight: 80, variant: 'hot', attributes: { category: 'link' } });
    expect(edges[1]).toMatchObject({ weight: undefined, variant: 'default' });
  });
});

describe('edgeWeight', () => {
  it('scales throughput and daily volume, capped at full width', () => {
    expect(edgeWeight({ id: 'a', source: 'x', target: 'y', kind: 'link', mbps: 250 })).toBe(100);
    expect(edgeWeight({ id: 'a', source: 'x', target: 'y', kind: 'traffic', bytes: 3_000_000 })).toBe(3);
  });
});

describe('relationshipsOf', () => {
  it('lists both directions with a readable predicate', () => {
    expect(relationshipsOf(data, 'host:t5610')).toEqual([
      { id: 'link:gateway->host:t5610', target: 'gateway', targetTitle: 'UDM', predicate: 'linked from · 80 Mbps', direction: 'in' },
      { id: 'runs:host:t5610->container:t5610/kibana', target: 'container:t5610/kibana', targetTitle: 'kibana', predicate: 'runs', direction: 'out' },
    ]);
  });
});
