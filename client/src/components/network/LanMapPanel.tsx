import React, { useMemo } from 'react';
import { GraphCanvas, GraphInspector, Panel } from '@tinkermonkey/heimdall-ui';
import type { NETWORK_DATA } from '@homelab/shared';
import { usePersistedState } from '../../utils/localStorage';
import { isStructural, lanRelationships, toLanGraph } from './lanGraph';
import './NetworkView.css';

interface Props {
  data: Pick<NETWORK_DATA, 'clients' | 'ipsEvents' | 'gateway' | 'subsystems' | 'events'>;
}

// The LAN as the UDM Pro sees it, on Heimdall's galaxy layout: networks orbit
// the UDM, clients orbit their network, and a client's size is its traffic
// (log-scaled, see trafficWeight).
export const LanMapPanel: React.FC<Props> = ({ data }) => {
  const [selectedId, setSelectedId] = usePersistedState<string>('selectedLanNode', '');
  const graph = useMemo(() => toLanGraph(data), [data]);

  const selected = graph.details.get(selectedId) ?? null;
  const inspectorNode = selected ? {
    id: selected.id,
    title: selected.label,
    kind: selected.kind,
    description: selected.description,
    metadata: selected.metadata,
  } : null;
  const relationships = useMemo(
    () => (selected ? lanRelationships(graph, selected.id) : []),
    [graph, selected],
  );

  const { total, wired, wireless } = data.clients;
  const detections = data.ipsEvents.length;

  return (
    <Panel
      className="panel-flush"
      title="LAN map"
      subtitle={`${total} clients · ${wired} wired · ${wireless} Wi-Fi${detections ? ` · ${detections} IPS detections` : ''} · size is traffic since the client connected (log scale), amber is an IPS target`}
    >
      <div className="lan-map">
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
