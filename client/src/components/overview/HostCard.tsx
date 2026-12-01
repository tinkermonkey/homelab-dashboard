import React from 'react';
import type { Server } from '@homelab/shared';
import { Panel, MetricRow, Avatar } from '@tinkermonkey/heimdall-ui';
import { ROLE_COLOR, cpuTone, memTone, diskTone } from '../../utils/hostUtils';
import { timeAgo } from '../../utils/time';

interface HostCardProps {
  server: Server;
}

export const HostCard: React.FC<HostCardProps> = ({ server }) => {
  const offline = server.status === 'offline';
  const statusTone = server.status === 'warn' ? 'amber' : server.status === 'err' || offline ? 'rose' : 'emerald';

  return (
    <Panel className="panel-flush">
      <div className="srv-head">
        <Avatar name={server.id.replace(/-/g, ' ')} color={ROLE_COLOR[server.role]} size="md" shape="rounded" decorative />
        <div className="srv-head__main">
          <span className="srv-head__name">
            {server.id}
            <span className={`pulse-dot pulse-dot--${statusTone} pulse-dot--sm`} />
          </span>
          <span className="srv-head__sub">{server.hostname} · {server.ip}</span>
        </div>
        <div className="srv-head__right">
          <span className="k">{offline ? 'last seen' : 'uptime'}</span>
          <span className="v">{offline ? timeAgo(server.lastSeen) : server.uptime || '—'}</span>
        </div>
      </div>

      {offline ? (
        <div className="srv-body srv-body--offline">
          No metrics from this host since {server.lastSeen ? new Date(server.lastSeen).toLocaleString() : 'it was added'}.
        </div>
      ) : (
      <div className="srv-body">
        <MetricRow
          label="CPU"
          value={server.cpu.v}
          unit="%"
          percent={server.cpu.v}
          color={cpuTone(server.cpu.v)}
          sparklineData={server.cpu.hist}
        />
        <MetricRow
          label="MEM"
          value={`${server.mem.used}/${server.mem.total}`}
          unit={server.mem.unit}
          percent={server.mem.v}
          color={memTone(server.mem.v)}
          sparklineData={server.mem.hist}
        />
        <MetricRow
          label="DISK"
          value={`${server.disk.used}/${server.disk.total}`}
          unit={server.disk.unit}
          percent={server.disk.v}
          color={diskTone(server.disk.v)}
          sparklineData={server.disk.hist}
        />
        <MetricRow
          label="NET"
          value={`↓${server.net.down} ↑${server.net.up}`}
          unit={server.net.unit}
          percent={Math.min(100, server.net.v * 2)}
          color={ROLE_COLOR[server.role]}
          sparklineData={server.net.hist}
        />
      </div>
      )}

      <div className="srv-foot">
        <div>
          <span className="k">os</span>
          <span className="v">{server.os || '—'}</span>
        </div>
        <div>
          <span className="k">load</span>
          <span className="v">{server.load || '—'}</span>
        </div>
        <div>
          <span className="k">containers</span>
          <span className="v">{server.containers}</span>
        </div>
      </div>
    </Panel>
  );
};
