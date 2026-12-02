import React, { useMemo, useRef, useState } from 'react';
import { GraphCanvas, GraphInspector, Panel } from '@tinkermonkey/heimdall-ui';
import type { NETWORK_DATA } from '@homelab/shared';
import { usePersistedState } from '../../utils/localStorage';
import { isStructural, lanRelationships, layoutKey, toLanGraph } from './lanGraph';
import './NetworkView.css';

interface Props {
  data: Pick<NETWORK_DATA, 'clients' | 'ipsEvents' | 'gateway' | 'subsystems' | 'events'>;
}

// The LAN as the UDM Pro sees it, on Heimdall's galaxy layout: networks orbit
// the UDM, clients orbit their network, and a client's size is its traffic
// (log-scaled, see trafficWeight).
export const LanMapPanel: React.FC<Props> = ({ data }) => {
  const [selectedId, setSelectedId] = usePersistedState<string>('selectedLanNode', '');
  // Fullscreen takes the map and its inspector together, not the canvas alone
  const containerRef = useRef<HTMLDivElement>(null);
  const fresh = useMemo(() => toLanGraph(data), [data]);
  // GraphCanvas lays out again whenever it gets new node or edge arrays, and
  // the data changes on every 30 s poll. Keep the drawn arrays while the
  // layout key is the same; the inspector still reads the fresh details.
  const [drawn, setDrawn] = useState(fresh);
  if (drawn !== fresh && layoutKey(drawn) !== layoutKey(fresh)) setDrawn(fresh);
  const graph = { nodes: drawn.nodes, edges: drawn.edges, details: fresh.details };

  const selected = graph.details.get(selectedId) ?? null;
  const inspectorNode = selected ? {
    id: selected.id,
    title: selected.label,
    kind: selected.kind,
    description: selected.description,
    metadata: selected.metadata,
  } : null;
  const relationships = useMemo(
    () => (selected ? lanRelationships(fresh, selected.id) : []),
    [fresh, selected],
  );

  const { total, wired, wireless } = data.clients;
  const detections = data.ipsEvents.length;

  return (
    <Panel
      className="panel-flush"
      title="LAN map"
      subtitle={`${total} clients · ${wired} wired · ${wireless} Wi-Fi${detections ? ` · ${detections} IPS detections` : ''} · size is traffic since the client connected (log scale), amber is in an IPS detection`}
    >
      <div className="lan-map" ref={containerRef}>
        <GraphCanvas
          nodes={graph.nodes}
          edges={graph.edges}
          layout="galaxy"
          isStructuralEdge={isStructural}
          showAllRelations
          selectedNodeId={selectedId}
          onNodeSelect={setSelectedId}
          onBackgroundClick={() => setSelectedId('')}
          fitView
          fullscreenContainerRef={containerRef}
          className="lan-map__canvas"
        />
        <GraphInspector
          node={inspectorNode}
          relationships={relationships}
          onNodeSelect={setSelectedId}
          emptyStateText="Select the UDM, a network or a client to see its traffic and connections."
          className="lan-map__inspector"
        />
      </div>
    </Panel>
  );
};
