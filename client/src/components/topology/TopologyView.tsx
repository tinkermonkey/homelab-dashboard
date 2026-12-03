import React, { useCallback, useMemo, useRef } from 'react';
import {
  GraphCanvas, GraphInspector, TopologyNode, PageHeader, Chip, AlertStrip,
  type GraphCanvasProps, type TopologyNodeStatus,
} from '@tinkermonkey/heimdall-ui';
import type { TopologyNode as TopoNode } from '@homelab/shared';
import { usePersistedState } from '../../utils/localStorage';
import { asEyebrow } from '../../utils/pageHeader';
import { timeAgo } from '../../utils/time';
import { useTopology, useCluster } from '../../hooks/useAPI';
import { LAYER_LABELS, LAYERING, relationshipsOf, toGraph } from './topologyGraph';
import './TopologyView.css';

const STATUS: Record<TopoNode['status'], TopologyNodeStatus> = {
  ok: 'ok',
  warn: 'warning',
  err: 'error',
  offline: 'idle',
  unknown: 'idle',
};

const LANE_OPTIONS = { orientation: 'horizontal' as const, intraLinks: 'none' as const, skipLayerRouting: 'gutter' as const };

export const TopologyView: React.FC = () => {
  const [selectedId, setSelectedId] = usePersistedState<string>('selectedTopologyHost', '');
  const { data, isLoading, error } = useTopology();
  const { data: clusterData } = useCluster();
  // Fullscreen takes the map and its inspector together, not the canvas alone
  const containerRef = useRef<HTMLDivElement>(null);

  const byId = useMemo(() => new Map((data?.nodes ?? []).map(n => [n.id, n])), [data]);
  const graph = useMemo(() => (data ? toGraph(data) : { nodes: [], edges: [] }), [data]);

  // A second click on the selected node clears it, as the lanes' own selection does
  const toggleSelected = useCallback((id: string) => setSelectedId(selectedId === id ? '' : id), [selectedId, setSelectedId]);

  // GraphCanvas doesn't select a custom node on click: the card calls props.onSelect,
  // which also makes it a focusable button with a pointer cursor.
  const renderNode = useCallback<NonNullable<GraphCanvasProps['renderNode']>>((node, selected, _hierarchy, props) => {
    const n = byId.get(node.id);
    return (
      <TopologyNode
        title={node.label}
        nodeRole={n ? (n.host && n.kind !== 'host' ? `${n.kind} · ${n.host}` : n.kind) : undefined}
        status={n ? STATUS[n.status] : 'idle'}
        selected={selected}
        onSelect={props?.onSelect ? () => props.onSelect?.(node.id) : undefined}
      />
    );
  }, [byId]);

  const selected = byId.get(selectedId) ?? null;
  const inspectorNode = selected ? {
    id: selected.id,
    title: selected.label,
    kind: selected.kind,
    description: selected.description,
    metadata: { layer: LAYER_LABELS[selected.layer], status: selected.status, ...selected.metadata },
  } : null;
  const relationships = useMemo(
    () => (data && selected ? relationshipsOf(data, selected.id) : []),
    [data, selected],
  );

  if (isLoading) {
    return (
      <div className="topology-view">
        <PageHeader eyebrow="" title="Loading topology…" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="topology-view">
        <PageHeader eyebrow="" title="Failed to load topology" subtitle={error?.message ?? 'Unknown error'} />
      </div>
    );
  }

  const unhealthy = data.nodes.filter(n => n.status === 'err' || n.status === 'warn' || (n.status === 'offline' && n.kind === 'host'));

  return (
    <div className="topology-view">
      <PageHeader
        eyebrow={asEyebrow(
          <span className="eyebrow-row">
            <Chip variant="violet">topology · {data.nodes.length} nodes</Chip>
            <span className="mono-meta">{data.edges.length} links · built {timeAgo(data.generatedAt)}</span>
          </span>,
        )}
        idChip={`/cluster/${(clusterData?.cluster?.name ?? 'cluster').toLowerCase()}/topology`}
        title="Topology"
        subtitle="How traffic reaches the homelab, lane by lane: the internet, the Cloudflare tunnel and the tailnet, the UDM, each host's interfaces, the hosts, the applications they run (proxied by Caddy or the tunnel), the containers each application is made of and those that belong to none, and where hosts send traffic. Line width is current throughput; colour is health."
      />

      {data.degraded && data.degraded.length > 0 && (
        <AlertStrip
          alerts={[{ id: 'degradation', severity: 'warn', message: `Partial data: ${data.degraded.join(', ')} unavailable, so parts of the map are missing.` }]}
          style={{ marginBottom: 16 }}
        />
      )}
      {unhealthy.length > 0 && (
        <AlertStrip
          alerts={[{
            id: 'unhealthy',
            severity: unhealthy.some(n => n.status === 'err') ? 'error' : 'warn',
            message: `Needs attention: ${unhealthy.map(n => `${n.label} (${n.status})`).join(', ')}`,
          }]}
          style={{ marginBottom: 16 }}
        />
      )}

      <div className="topology-container" ref={containerRef}>
        <GraphCanvas
          nodes={graph.nodes}
          edges={graph.edges}
          layout="layer-lanes"
          layering={LAYERING}
          laneOptions={LANE_OPTIONS}
          selectedNodeId={selectedId}
          onNodeSelect={toggleSelected}
          onBackgroundClick={() => setSelectedId('')}
          renderNode={renderNode}
          fitView
          fullscreenContainerRef={containerRef}
          className="graph-canvas-topology"
        />
        <GraphInspector
          node={inspectorNode}
          relationships={relationships}
          onNodeSelect={setSelectedId}
          emptyStateText="Select a node to see its health, traffic and connections."
          className="graph-inspector-topology"
        />
      </div>
    </div>
  );
};
