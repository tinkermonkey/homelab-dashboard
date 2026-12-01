import React from 'react';
import type { Server } from '@homelab/shared';
import {
  PageHeader, Panel, Table, ProgressBar, Chip, AlertStrip, Avatar,
} from '@tinkermonkey/heimdall-ui';
import type { Column, StatusColor } from '@tinkermonkey/heimdall-ui';
import { useCluster } from '../../hooks/useAPI';
import { ErrorView } from '../shared/ErrorView';
import { asEyebrow } from '../../utils/pageHeader';
import { ROLE_COLOR, cpuTone, memTone, diskTone } from '../../utils/hostUtils';

function MetricBar({ percent, color }: { percent: number; color: StatusColor }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, minWidth: 60 }}>
        <ProgressBar percent={percent} color={color} height={6} />
      </div>
      <span className="cell-mono" style={{ width: 34, textAlign: 'right' }}>{percent}%</span>
    </div>
  );
}

const COLUMNS: Column<Server>[] = [
  {
    key: 'id',
    label: 'Host',
    width: '22%',
    render: (_v, row) => (
      <div className="row" style={{ gap: 10 }}>
        <Avatar name={row.id.replace(/-/g, ' ')} color={ROLE_COLOR[row.role]} size="sm" shape="rounded" decorative />
        <div>
          <div className="cell-name">{row.id}</div>
          <div className="cell-sub">{row.ip}{row.os ? ` · ${row.os}` : ''}</div>
        </div>
      </div>
    ),
  },
  {
    key: 'role',
    label: 'Role',
    width: '12%',
    render: (v) => <Chip variant={ROLE_COLOR[v as Server['role']]}>{String(v)}</Chip>,
  },
  {
    key: 'cpu',
    label: 'CPU',
    width: '16%',
    render: (_v, row) => row.status === 'offline' ? <Offline row={row} /> : <MetricBar percent={row.cpu.v} color={cpuTone(row.cpu.v)} />,
  },
  {
    key: 'mem',
    label: 'Memory',
    width: '16%',
    render: (_v, row) => row.status === 'offline' ? null : <MetricBar percent={row.mem.v} color={memTone(row.mem.v)} />,
  },
  {
    key: 'disk',
    label: 'Disk',
    width: '16%',
    render: (_v, row) => row.status === 'offline' ? null : <MetricBar percent={row.disk.v} color={diskTone(row.disk.v)} />,
  },
  {
    key: 'uptime',
    label: 'Uptime',
    width: '12%',
    render: (v) => <span className="cell-mono">{String(v) || '—'}</span>,
  },
  {
    key: 'containers',
    label: '',
    width: '8%',
    render: (v) => <span className="tag-pill" style={{ whiteSpace: 'nowrap' }}>{String(v)} ctr</span>,
  },
];

function Offline({ row }: { row: Server }) {
  return (
    <span className="cell-sub">
      offline{row.lastSeen ? ` · last seen ${new Date(row.lastSeen).toLocaleDateString()}` : ''}
    </span>
  );
}

export const ServersView: React.FC = () => {
  const { data, isLoading, error } = useCluster();
  if (isLoading) return <div style={{ padding: 24 }}>Loading…</div>;
  if (error || !data) return (
    <ErrorView
      title="Failed to Load Server Data"
      message={error instanceof Error ? error.message : 'Could not fetch cluster data. Please try again in a moment.'}
    />
  );

  const servers = data.servers ?? [];
  const reachable = servers.filter(s => s.status !== 'offline').length;

  return (
    <>
      <PageHeader
        eyebrow={asEyebrow(
          <span className="eyebrow-row">
            <Chip variant="cyan">hosts · {servers.length}</Chip>
            <span className="mono-meta">{reachable} online · polled 15 s</span>
          </span>
        )}
        idChip={`/cluster/${(data?.cluster?.name ?? 'cluster').toLowerCase()}/servers`}
        title="Servers"
        subtitle={`Physical and virtual hosts in the ${data?.cluster?.name ?? 'homelab'} cluster.`}
      />
      {data?.degraded && data.degraded.length > 0 && (
        <AlertStrip
          alerts={[{ id: 'degradation', severity: 'warn', message: `Partial Data: ${data.degraded.join(', ')} are temporarily unavailable. Showing cached data.` }]}
          style={{ marginBottom: '24px' }}
        />
      )}
      <Panel className="panel-flush">
        <Table columns={COLUMNS} data={servers} rowKey="id" />
      </Panel>
    </>
  );
};
