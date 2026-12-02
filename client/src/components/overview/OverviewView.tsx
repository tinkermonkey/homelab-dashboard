import React from 'react';
import type { LAB_DATA } from '@homelab/shared';
import { AlertStrip, PageHeader, StatGrid, StatTile, Chip, Button } from '@tinkermonkey/heimdall-ui';
import { Icon } from '@tinkermonkey/heimdall-ui';
import { HostCard } from './HostCard';
import { GatewayPanel } from './GatewayPanel';
import { ApplicationsPanel } from '../applications/ApplicationsPanel';
import { useApplications } from '../../hooks/useAPI';
import { asEyebrow } from '../../utils/pageHeader';
import { timeAgo } from '../../utils/time';

interface OverviewViewProps {
  data: LAB_DATA & { degraded?: string[] };
  onRefresh?: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ data, onRefresh }) => {
  const { cluster, gateway } = data;
  const offline = data.servers.filter(s => s.status === 'offline').map(s => s.id);
  const running = data.containers.filter(c => c.state === 'running').length;
  const failing = data.containers.filter(c => c.state === 'failed' || c.state === 'degraded').length;
  const { data: apps } = useApplications();

  return (
    <div className="overview-view">
      <PageHeader
        eyebrow={asEyebrow(
          <span className="eyebrow-row">
            <Chip variant="amber">cluster · {cluster.name}</Chip>
            <span className="mono-meta">{cluster.location ? `${cluster.location} · ` : ''}last sync {timeAgo(cluster.lastSync)}</span>
          </span>
        )}
        idChip={`/cluster/${cluster.name.toLowerCase()}`}
        title="Overview"
        subtitle="Resource state across hosts, gateway health, and the applications they serve. Polled every 15 s."
        actions={
          <Button variant="secondary" size="sm" onClick={onRefresh}>
            <Icon name="reload" size={13} />
            Refresh
          </Button>
        }
      />

      {data.degraded && data.degraded.length > 0 && (
        <AlertStrip
          alerts={[{ id: 'degradation', severity: 'warn', message: `Partial Data: ${data.degraded.join(', ')} are temporarily unavailable. Showing cached data.` }]}
          style={{ marginBottom: '24px' }}
        />
      )}

      <StatGrid columns={4}>
        <StatTile
          color={offline.length > 0 ? 'amber' : 'emerald'}
          label="Hosts online"
          value={`${cluster.hostsOnline}/${cluster.hostsTotal}`}
          meta={offline.length > 0 ? `${offline.join(', ')} offline` : 'all reporting'}
          metaIcon={offline.length > 0 ? 'alert' : 'check'}
        />
        <StatTile
          color={failing > 0 ? 'rose' : 'cyan'}
          label="Containers running"
          value={`${running}/${data.containers.length}`}
          meta={failing > 0 ? `${failing} unhealthy` : 'all healthy'}
          metaIcon={failing > 0 ? 'alert' : 'check'}
        />
        <StatTile
          color="violet"
          label="WAN now"
          value={`↓ ${gateway.downMbps} Mbps`}
          meta={`↑ ${gateway.upMbps} Mbps`}
          sparkData={gateway.downHist}
        />
        <StatTile
          color="emerald"
          label="Cluster uptime"
          value={`${cluster.uptimeDays}d ${cluster.uptimeHours}h`}
          meta="shortest among online hosts"
        />
      </StatGrid>

      <div className="srv-grid">
        {data.servers.map(server => (
          <HostCard key={server.id} server={server} />
        ))}
      </div>

      <GatewayPanel gateway={gateway} />
      {apps && apps.applications.length > 0 && <ApplicationsPanel applications={apps.applications} />}
    </div>
  );
};
