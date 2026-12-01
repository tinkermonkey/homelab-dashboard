import React, { useState, useMemo } from 'react';
import type { App } from '@homelab/shared';
import { Panel, TabBar, Table, VersionPill, Chip } from '@tinkermonkey/heimdall-ui';
import type { Column } from '@tinkermonkey/heimdall-ui';

interface AppsPanelProps {
  apps: App[];
}

const STATE_COLOR: Record<App['state'], 'emerald' | 'amber' | 'rose' | 'cyan' | 'neutral'> = {
  running: 'emerald',
  degraded: 'amber',
  failed: 'rose',
  updating: 'cyan',
  stopped: 'neutral',
};

type AppRow = App & { _key: string };

const COLUMNS: Column<AppRow>[] = [
  {
    key: 'id',
    label: 'Service',
    width: '24%',
    render: (_v, row) => (
      <div>
        <div className="cell-name">{row.id}</div>
        <div className="cell-sub">{row.meta}</div>
      </div>
    ),
  },
  {
    key: 'host',
    label: 'Host',
    width: '14%',
    render: (v) => <span className="cell-mono">{String(v)}</span>,
  },
  {
    key: 'image',
    label: 'Image',
    width: '30%',
    render: (v) => (
      <span className="cell-mono" title={String(v)} style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {String(v)}
      </span>
    ),
  },
  {
    key: 'version',
    label: 'Version',
    width: '14%',
    render: (v) => <VersionPill>{String(v)}</VersionPill>,
  },
  {
    key: 'state',
    label: 'State',
    width: '14%',
    render: (v) => {
      const state = v as App['state'];
      return <Chip variant={STATE_COLOR[state] ?? 'neutral'}>{state}</Chip>;
    },
  },
];

export const AppsPanel: React.FC<AppsPanelProps> = ({ apps }) => {
  const [hostId, setHostId] = useState<string>('all');

  // One tab per host that runs containers
  const tabs = useMemo(() => {
    const hosts = [...new Set(apps.map(a => a.host))].sort();
    return [
      { id: 'all', label: 'all', count: apps.length },
      ...hosts.map(h => ({ id: h, label: h, count: apps.filter(a => a.host === h).length })),
    ];
  }, [apps]);

  const filtered = useMemo((): AppRow[] => {
    const list = hostId === 'all' ? apps : apps.filter(a => a.host === hostId);
    return list.map(a => ({ ...a, _key: `${a.host}/${a.id}` }));
  }, [apps, hostId]);

  const running = apps.filter(a => a.state === 'running').length;

  return (
    <Panel
      className="panel-flush"
      title="Applications"
      subtitle={`${apps.length} services · ${running} running`}
    >
      <div style={{ padding: '8px 14px 0' }}>
        <TabBar tabs={tabs} activeTabId={hostId} onSelectTab={setHostId} />
      </div>
      <Table columns={COLUMNS} data={filtered} rowKey="_key" />
    </Panel>
  );
};
