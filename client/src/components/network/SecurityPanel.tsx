import React, { useMemo } from 'react';
import { Chip, Panel, Table } from '@tinkermonkey/heimdall-ui';
import type { Column } from '@tinkermonkey/heimdall-ui';
import type { IpsEvent, NETWORK_DATA, NetworkEvent } from '@homelab/shared';
import { timeAgo } from '../../utils/time';
import { otherEvents } from './events';

const SEVERITY_TONE: Record<IpsEvent['severity'], 'rose' | 'amber' | 'cyan'> = {
  critical: 'rose',
  warning: 'amber',
  info: 'cyan',
};

type IpsRow = IpsEvent & { target: string };

const EVENTS_SHOWN = 15;

const IPS_COLS: Column<IpsRow>[] = [
  { key: 'timestamp', label: 'When', width: '12%', render: (v) => <span className="cell-mono">{timeAgo(String(v))}</span> },
  { key: 'severity', label: 'Severity', width: '12%', render: (v) => <Chip variant={SEVERITY_TONE[v as IpsEvent['severity']]}>{String(v)}</Chip> },
  { key: 'srcIp', label: 'Source', width: '16%', render: (v) => <span className="cell-mono">{String(v) || '—'}</span> },
  { key: 'target', label: 'Target', width: '18%', render: (v) => <span className="cell-mono">{String(v)}</span> },
  { key: 'message', label: 'Detection', width: '42%', render: (v) => <span style={{ fontSize: 12.5 }}>{String(v)}</span> },
];

const EVENT_COLS: Column<NetworkEvent>[] = [
  { key: 'timestamp', label: 'When', width: '12%', render: (v) => <span className="cell-mono">{timeAgo(String(v))}</span> },
  { key: 'category', label: 'Category', width: '20%', render: (v) => <span className="tag-pill">{String(v).toLowerCase().replace(/_/g, ' ') || '—'}</span> },
  { key: 'subject', label: 'Event', width: '68%', render: (v) => <span style={{ fontSize: 12.5 }}>{String(v)}</span> },
];

interface Props {
  data: Pick<NETWORK_DATA, 'clients' | 'ipsEvents' | 'gateway' | 'subsystems' | 'events'>;
}

// The UDM's IPS detections, with each end named when it is a known client,
// and its recent network events.
export const SecurityPanel: React.FC<Props> = ({ data }) => {
  const ips = useMemo((): IpsRow[] => {
    const names = new Map(data.clients.list.filter(c => c.ip).map(c => [c.ip, c.hostname]));
    return data.ipsEvents.map(e => ({
      ...e,
      srcIp: names.get(e.srcIp) ?? e.srcIp,
      target: (e.dstIp && names.get(e.dstIp)) || e.dstIp || '—',
    }));
  }, [data]);
  const events = useMemo(() => otherEvents(data.events), [data.events]);

  return (
    <>
      <Panel
        className="panel-flush"
        title="IPS detections"
        subtitle={`${ips.length} recent, from the UDM's intrusion prevention`}
      >
        <Table columns={IPS_COLS} data={ips} rowKey="id" emptyState="No IPS detections in the UDM's recent alerts." />
      </Panel>
      <Panel
        className="panel-flush"
        title="Network events"
        subtitle={`latest ${Math.min(EVENTS_SHOWN, events.length)} of ${events.length}: clients joining and leaving, devices, VPN`}
      >
        <Table columns={EVENT_COLS} data={events.slice(0, EVENTS_SHOWN)} rowKey="id" emptyState="No recent network events." />
      </Panel>
    </>
  );
};
