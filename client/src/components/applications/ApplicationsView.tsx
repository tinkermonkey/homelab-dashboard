import React from 'react';
import { PageHeader, Chip, AlertStrip } from '@tinkermonkey/heimdall-ui';
import { useApplications, useCluster } from '../../hooks/useAPI';
import { ErrorView } from '../shared/ErrorView';
import { ApplicationsPanel } from './ApplicationsPanel';
import { asEyebrow } from '../../utils/pageHeader';

export const ApplicationsView: React.FC = () => {
  const { data, isLoading, error } = useApplications();
  const { data: clusterData } = useCluster();

  if (isLoading) return <PageHeader eyebrow="" title="Loading applications…" />;
  if (error || !data) return (
    <ErrorView
      title="Failed to Load Applications"
      message={error instanceof Error ? error.message : 'Could not fetch applications. Please try again in a moment.'}
    />
  );

  const failing = data.applications.filter(a => a.status === 'err' || a.status === 'warn' || a.status === 'offline');

  return (
    <>
      <PageHeader
        eyebrow={asEyebrow(
          <span className="eyebrow-row">
            <Chip variant="cyan">applications · {data.applications.length}</Chip>
            <span className="mono-meta">polled every 30 s</span>
          </span>
        )}
        idChip={`/cluster/${(clusterData?.cluster?.name ?? 'cluster').toLowerCase()}/applications`}
        title="Applications"
        subtitle="The services the homelab declares as applications, and every hostname it serves: Caddy's virtual hosts on the tailnet and the LAN, and the Cloudflare tunnel's routes. An application without a hostname is reached on the LAN at its host's address. Each comes with the host and containers that run it; health is the serving container's."
      />
      {data.degraded?.includes('manifest') ? (
        <AlertStrip
          alerts={[{ id: 'manifest', severity: 'warn', message: 'The edge manifest (TOPOLOGY_MANIFEST) is missing, so there are no applications to list. The homelab-dashboard Ansible role writes it.' }]}
        />
      ) : data.degraded && data.degraded.length > 0 ? (
        <AlertStrip
          alerts={[{ id: 'degradation', severity: 'warn', message: `Partial data: ${data.degraded.join(', ')} unavailable, so some health and containers are missing.` }]}
        />
      ) : null}
      {failing.length > 0 && (
        <AlertStrip
          alerts={[{
            id: 'failing',
            severity: failing.some(a => a.status === 'err') ? 'error' : 'warn',
            message: `Needs attention: ${failing.map(a => a.name).join(', ')}`,
          }]}
        />
      )}
      <ApplicationsPanel applications={data.applications} />
    </>
  );
};
