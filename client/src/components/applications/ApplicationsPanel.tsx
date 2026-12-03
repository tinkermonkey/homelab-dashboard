import React, { useMemo, useState } from 'react';
import type { Application, ApplicationAccess, TopologyStatus } from '@homelab/shared';
import { Chip, Panel, TabBar, Table, type Column } from '@tinkermonkey/heimdall-ui';

type Color = 'emerald' | 'amber' | 'rose' | 'cyan' | 'violet' | 'neutral';

const STATUS: Record<TopologyStatus, { color: Color; label: string }> = {
  ok: { color: 'emerald', label: 'healthy' },
  warn: { color: 'amber', label: 'degraded' },
  err: { color: 'rose', label: 'failing' },
  offline: { color: 'neutral', label: 'host offline' },
  unknown: { color: 'neutral', label: 'unknown' },
};

const ACCESS: Record<ApplicationAccess, { color: Color; label: string }> = {
  cloudflare: { color: 'amber', label: 'cloudflare tunnel' },
  tailscale: { color: 'violet', label: 'tailnet' },
  lan: { color: 'cyan', label: 'lan' },
};

type Row = Application & { _key: string };

const COLUMNS: Column<Row>[] = [
  {
    key: 'name',
    label: 'Application',
    width: '26%',
    render: (_v, row) => (
      <div>
        <div className="cell-name">{row.name}</div>
        {row.hostname
          ? <a className="cell-sub" href={`https://${row.hostname}`} target="_blank" rel="noreferrer">{row.hostname}</a>
          : row.upstream
            ? <a className="cell-sub" href={`http://${row.upstream}`} target="_blank" rel="noreferrer">{row.upstream}</a>
            : <span className="cell-sub">no address</span>}
      </div>
    ),
  },
  {
    key: 'access',
    label: 'Reached through',
    width: '16%',
    render: (v) => {
      const a = ACCESS[v as ApplicationAccess];
      return <Chip variant={a.color}>{a.label}</Chip>;
    },
  },
  {
    key: 'host',
    label: 'Host',
    width: '14%',
    render: (_v, row) => <span className="cell-mono" title={row.upstream ?? undefined}>{row.host ?? row.upstream ?? '—'}</span>,
  },
  {
    key: 'containers',
    label: 'Containers',
    width: '30%',
    render: (_v, row) => row.containers.length === 0
      ? <span className="cell-sub">not in Docker</span>
      : (
        <div className="row row--wrap">
          {row.containers.map(c => (
            <span key={c.name} className="tag-pill" title={c.state}>{c.name}</span>
          ))}
        </div>
      ),
  },
  {
    key: 'status',
    label: 'Health',
    width: '14%',
    render: (v) => {
      const s = STATUS[v as TopologyStatus];
      return <Chip variant={s.color}>{s.label}</Chip>;
    },
  },
];

interface Props {
  applications: Application[];
}

// The homelab's applications, one row each, filterable by how they are
// reached.
export const ApplicationsPanel: React.FC<Props> = ({ applications }) => {
  const [access, setAccess] = useState<string>('all');

  const tabs = useMemo(() => {
    const kinds = (Object.keys(ACCESS) as ApplicationAccess[]).filter(k => applications.some(a => a.access === k));
    return [
      { id: 'all', label: 'all', count: applications.length },
      ...kinds.map(k => ({ id: k, label: ACCESS[k].label, count: applications.filter(a => a.access === k).length })),
    ];
  }, [applications]);

  const rows = useMemo((): Row[] => (access === 'all' ? applications : applications.filter(a => a.access === access))
    .map(a => ({ ...a, _key: a.id })), [applications, access]);

  const healthy = applications.filter(a => a.status === 'ok').length;

  return (
    <Panel
      className="panel-flush"
      title="Applications"
      subtitle={`${applications.length} applications · ${healthy} healthy`}
    >
      <div style={{ padding: '8px 14px 0' }}>
        <TabBar tabs={tabs} activeTabId={access} onSelectTab={setAccess} />
      </div>
      <Table columns={COLUMNS} data={rows} rowKey="_key" />
    </Panel>
  );
};
