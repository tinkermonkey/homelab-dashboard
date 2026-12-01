import React, { useMemo } from 'react';
import {
  PageHeader, StatGrid, StatTile, Panel, LineChart, KVGrid, Table, Chip, AlertStrip,
} from '@tinkermonkey/heimdall-ui';
import type { Column } from '@tinkermonkey/heimdall-ui';
import { useCluster, useDocker, useNetwork } from '../../hooks/useAPI';
import { timeAgo } from '../../utils/time';
import { parsePortMapping } from '../../utils/ports';
import { ErrorView } from '../shared/ErrorView';
import { asEyebrow } from '../../utils/pageHeader';
import { LanMapPanel } from './LanMapPanel';
import { SecurityPanel } from './SecurityPanel';

interface PublishedService {
  _key: string;
  service: string;
  host: string;
  published: string;
  target: string;
  proto: string;
  net: string;
}

const PUB_COLS: Column<PublishedService>[] = [
  {
    key: 'service',
    label: 'Service',
    width: '24%',
    render: (v) => <span className="cell-name" style={{ fontSize: 12.5 }}>{String(v)}</span>,
  },
  { key: 'host', label: 'Host', width: '14%', render: (v) => <span className="cell-mono">{String(v)}</span> },
  {
    key: 'published',
    label: 'Published',
    width: '16%',
    render: (_v, row) => <span className="port-pill">:{row.published} → {row.target}</span>,
  },
  { key: 'proto', label: 'Proto', width: '12%', render: (v) => <span className="tag-pill">{String(v)}</span> },
  { key: 'net', label: 'Network', width: '34%', render: (v) => <span className="cell-mono">{String(v)}</span> },
];

export const NetworkView: React.FC = () => {
  const { data: cluster, isLoading, error: clusterError } = useCluster();
  const { data: docker } = useDocker();
  const { data: network, error: networkError } = useNetwork();

  const gw = cluster?.gateway;
  // A failed /api/network (500: homelab-data-mcp unreachable) hides the LAN map
  // and security panels, so say so rather than leaving them silently missing.
  const degraded = [...new Set([
    ...(cluster?.degraded ?? []),
    ...(network?.degraded ?? []),
    ...(networkError && !network ? ['udm (LAN map and security events)'] : []),
  ])];
  const clusterSlug = (cluster?.cluster?.name ?? 'cluster').toLowerCase();

  const published = useMemo((): PublishedService[] => {
    if (!docker) return [];
    const rows: PublishedService[] = [];
    docker.hosts.forEach(h =>
      h.containers.forEach(c =>
        (c.ports ?? []).forEach(p => {
          const mapping = parsePortMapping(p);
          if (!mapping) return;
          const { pub, target, proto } = mapping;

          rows.push({
            _key: `${c.id}-${p}`,
            service: c.name,
            host: h.id,
            published: pub,
            target,
            proto,
            net: c.networks[0] ?? '—',
          });
        })
      )
    );
    return rows;
  }, [docker]);

  if (isLoading && !cluster) {
    return (
      <PageHeader
        eyebrow={asEyebrow(<span className="eyebrow-row"><Chip variant="emerald">network · online</Chip></span>)}
        title="Network"
        subtitle="Loading network data…"
      />
    );
  }

  if (!gw) {
    if (clusterError) {
      return (
        <ErrorView
          title="Failed to Load Network Data"
          message={clusterError instanceof Error ? clusterError.message : 'Could not fetch network data. Please try again in a moment.'}
        />
      );
    }
    return (
      <PageHeader
        eyebrow="network"
        title="Network"
        subtitle="No gateway data available."
      />
    );
  }

  const wanKv = [
    { key: 'ISP', value: gw.isp || '—' },
    { key: 'ASN', value: gw.asn || '—' },
    { key: 'Public IP', value: gw.publicIp || '—' },
    { key: 'Ping', value: gw.pingMs != null ? `${gw.pingMs} ms` : '—' },
    { key: 'UDM remote VPN', value: `${gw.vpnPeersActive} active · ${gw.vpnPeers} users` },
  ];
  const statusTone = gw.status === 'online' ? 'emerald' : gw.status === 'degraded' ? 'amber' : 'rose';

  return (
    <>
      <PageHeader
        eyebrow={asEyebrow(
          <span className="eyebrow-row">
            <Chip variant={statusTone}>network · {gw.status}</Chip>
            <span className="mono-meta">{gw.hostname} · uptime {gw.statusFor || '—'}</span>
          </span>
        )}
        idChip={`/cluster/${clusterSlug}/network`}
        title="Network"
        subtitle="The WAN link and the LAN as the UDM Pro sees them, its security events, and the services published across the cluster."
      />

      {degraded.length > 0 && (
        <AlertStrip
          alerts={[{ id: 'degradation', severity: 'warn', message: `Partial Data: ${degraded.join(', ')} are temporarily unavailable. Showing cached data.` }]}
          style={{ marginBottom: '24px' }}
        />
      )}

      <StatGrid columns={3}>
        <StatTile
          color="cyan"
          label="Download"
          value={`${gw.downMbps} Mbps`}
          meta="wan link"
          metaIcon="arrowDown"
          sparkData={gw.downHist}
        />
        <StatTile
          color="violet"
          label="Upload"
          value={`${gw.upMbps} Mbps`}
          meta="wan link"
          metaIcon="arrowUp"
          sparkData={gw.upHist}
        />
        <StatTile
          color="emerald"
          label="Last speedtest"
          value={gw.speedtestDownMbps != null ? `${gw.speedtestDownMbps} Mbps` : '—'}
          meta={gw.speedtestDownMbps != null ? `↑ ${gw.speedtestUpMbps ?? '—'} Mbps · ${timeAgo(gw.speedtestAt)}` : 'no speedtest on the UDM'}
          metaIcon="clock"
        />
      </StatGrid>

      <Panel
        className="panel-flush"
        title="WAN throughput"
        subtitle="download / upload, Mbps: the UDM's readings while the dashboard is open, at most every 10 s (up to 30 min)"
      >
        <div style={{ padding: 14 }}>
          <LineChart
            series={[gw.downHist, gw.upHist]}
            colors={['#22d3ee', '#8b5cf6']}
            area
            axes
            grid
            style={{ width: '100%', height: 220 }}
          />
        </div>
      </Panel>

      <Panel title="WAN link" subtitle={gw.asn || '—'}>
        <KVGrid rows={wanKv} />
      </Panel>

      {network && <LanMapPanel data={network} />}
      {network && <SecurityPanel data={network} />}

      <Panel
        className="panel-flush"
        title="Published services"
        subtitle={`${published.length} port mappings`}
      >
        <Table columns={PUB_COLS} data={published} rowKey="_key" />
      </Panel>
    </>
  );
};
