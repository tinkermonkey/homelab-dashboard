import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import '@tinkermonkey/heimdall-ui/fonts';
import '@tinkermonkey/heimdall-ui/css';
import './styles/lab.css';
import './styles/globals.css';
import { Button, CommandPalette, Icon, PageHeader, ShellLayout, type Command } from '@tinkermonkey/heimdall-ui';
import { timeAgo } from './utils/time';
import { usePersistedState } from './utils/localStorage';
import { useApplications, useCluster, useStatus } from './hooks/useAPI';
import { NAV_TREE, PATH_TO_NAV_ID, NAV_ID_TO_PATH } from './components/shell/sidebarNav';
import { OverviewView } from './components/overview/OverviewView';
import { ContainersView } from './components/containers/ContainersView';
import { TopologyView } from './components/topology/TopologyView';
import { NetworkView } from './components/network/NetworkView';
import { ServersView } from './components/servers/ServersView';
import { ApplicationsView } from './components/applications/ApplicationsView';
import { StorageView } from './components/storage/StorageView';
import { LogsView } from './components/logs/LogsView';
import { SettingsView } from './components/settings/SettingsView';
import { ErrorView } from './components/shared/ErrorView';

// Build package Sidebar sections from nav tree + live cluster data
function buildNavSections(
  servers: { id: string; role: string; containers: number }[] = [],
  appCount = 0,
) {
  const totalContainers = servers.reduce((n, s) => n + s.containers, 0);

  return [{
    title: '',
    items: NAV_TREE.map(item => {
      switch (item.id) {
        // Keep Servers/Containers as leaf items: the package Sidebar makes
        // any parent-with-children expand-only (it never emits onSelectItem), so
        // injecting children would make these rows un-navigable. Drill-down into
        // a specific host lives inside the respective view.
        case 'servers':
          return { ...item, count: servers.length || undefined };
        case 'containers':
          return { ...item, count: totalContainers || undefined };
        case 'apps':
          return { ...item, count: appCount || undefined };
        default:
          return { ...item };
      }
    }),
  }];
}

// Resolve any nav id (including dynamic children like `servers/<id>`) to a route.
function resolveNavPath(id: string): string {
  if (NAV_ID_TO_PATH[id]) return NAV_ID_TO_PATH[id];
  if (id.startsWith('servers/')) return '/cluster/servers';
  if (id.startsWith('containers/')) return '/cluster/containers';
  return '/cluster/overview';
}


const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarCollapsed, setSidebarCollapsed] = usePersistedState('sidebarCollapsed', false);
  const [darkCanvas] = usePersistedState('darkCanvas', false);
  const [activeRoute, setActiveRoute] = usePersistedState('activeRoute', '/cluster/overview');
  const [density] = usePersistedState('density', 'regular');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const { data: clusterData, isLoading, error, refetch } = useCluster();
  const { data: statusData, error: statusError } = useStatus();
  const { data: appsData } = useApplications();
  const appCount = appsData?.applications.length ?? 0;

  const clusterName = clusterData?.cluster?.name ?? 'homelab';
  const activeNavId = PATH_TO_NAV_ID[location.pathname] ?? 'overview';

  const navSections = useMemo(
    () => buildNavSections(clusterData?.servers, appCount),
    [clusterData, appCount],
  );

  const activeLabel = NAV_TREE.find(item => item.id === activeNavId)?.label ?? 'Overview';
  const breadcrumbs = useMemo(
    () => [{ label: clusterName }, { label: activeLabel }],
    [clusterName, activeLabel],
  );

  const paletteCommands: Command[] = useMemo(() => NAV_TREE.map(item => ({
    id: item.id,
    label: item.label,
    icon: item.icon,
    group: 'Go to',
    onSelect: () => navigate(NAV_ID_TO_PATH[item.id] ?? '/cluster/overview'),
  })), [navigate]);

  useEffect(() => {
    document.body.classList.toggle('dark-canvas', darkCanvas);
  }, [darkCanvas]);

  useEffect(() => {
    document.body.classList.toggle('density-compact', density === 'compact');
  }, [density]);

  useEffect(() => {
    setActiveRoute(location.pathname);
  }, [location.pathname, setActiveRoute]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const overviewContent = isLoading ? (
    <PageHeader eyebrow="" title="Loading overview…" />
  ) : error ? (
    <ErrorView
      title="Failed to Load Overview"
      message="Could not fetch cluster data. Please try again in a moment."
      isDegraded={false}
    />
  ) : clusterData ? (
    <OverviewView data={clusterData} onRefresh={() => refetch()} />
  ) : (
    <ErrorView
      title="No Data Available"
      message="No cluster data could be loaded."
      isDegraded={false}
    />
  );

  // Statusbar metrics
  const hostCount = clusterData?.servers?.length ?? 0;
  const containerCount = clusterData?.servers?.reduce((sum, s) => sum + s.containers, 0) ?? 0;
  // Hosts needing attention: offline, or over the CPU/memory warning thresholds
  const attention = (clusterData?.servers ?? []).filter(s => s.status !== 'ok');
  const esDegraded = (clusterData?.degraded ?? []).includes('metricbeat');
  const downMbps = statusData?.downMbps ?? 0;
  const upMbps = statusData?.upMbps ?? 0;
  const cpu = statusData?.cpu ?? 0;
  const ping = statusData?.ping ?? 0;

  const statusLeft = (
    <div className="statusbar-group">
      <div className="sb-item">
        <span className={`pulse ${esDegraded ? 'amber' : 'emerald'} xs`} />
        elasticsearch<strong className="strong">{esDegraded ? ' unavailable' : ''}</strong>
      </div>
      {hostCount > 0 && (
        <>
          <span className="sb-divider" />
          <div className="sb-item">
            <strong className="strong">{hostCount}</strong> host{hostCount !== 1 ? 's' : ''}&ensp;·&ensp;
            <strong className="strong">{appCount}</strong> app{appCount !== 1 ? 's' : ''}&ensp;·&ensp;
            <strong className="strong">{containerCount}</strong> container{containerCount !== 1 ? 's' : ''}
          </div>
        </>
      )}
      {attention.length > 0 && (
        <>
          <span className="sb-divider" />
          <div className="sb-item">
            <span className="pulse amber xs" />
            {attention.map(s => `${s.id} ${s.status === 'offline' ? 'offline' : `cpu ${Math.round(s.cpu.v)}% mem ${Math.round(s.mem.v)}%`}`).join(' · ')}
          </div>
        </>
      )}
    </div>
  );

  const statusRight = (
    <div className="statusbar-group">
      {statusError ? (
        <>
          <div className="sb-item">
            <span className="pulse amber xs" />
            status unavailable
          </div>
          <span className="sb-divider" />
        </>
      ) : (
        <>
          <div className="sb-item">ping&ensp;<strong className="strong">{ping} ms</strong></div>
          <span className="sb-divider" />
          <div className="sb-item">
            ↓&ensp;<strong className="strong">{downMbps}</strong>&ensp;↑&ensp;<strong className="strong">{upMbps}</strong>&ensp;Mbps
          </div>
          <span className="sb-divider" />
          <div className="sb-item">cluster cpu&ensp;<strong className="strong">{cpu}%</strong></div>
          <span className="sb-divider" />
        </>
      )}
      <div className="sb-item">
        <Icon name="check" size={10} />
        &ensp;synced&ensp;<strong className="strong">{timeAgo(clusterData?.cluster?.lastSync)}</strong>
      </div>
    </div>
  );

  return (
    <>
      <ShellLayout
        appTitle={{ title: clusterName, version: clusterData?.cluster?.domain || 'cluster' }}
        sidebar={{
          sections: navSections,
          activeItemId: activeNavId,
          onSelectItem: (id) => navigate(resolveNavPath(id)),
          collapsed: sidebarCollapsed,
          onCollapse: setSidebarCollapsed,
        }}
        topbar={{
          breadcrumbs,
          children: (
            <>
              <Button variant="ghost" size="sm" onClick={() => setCommandPaletteOpen(true)} aria-label="Open command palette">
                <Icon name="search" size={14} /> <span className="kbd-hint">⌘K</span>
              </Button>
              <Button variant="ghost" size="sm" icon aria-label="Refresh" onClick={() => refetch()}>
                <Icon name="reload" size={14} />
              </Button>
            </>
          ),
        }}
        statusbar={{ left: statusLeft, right: statusRight }}
      >
        <div className="canvas-inner">
          <Routes>
            <Route path="/" element={<Navigate to={activeRoute} replace />} />
            <Route path="/cluster/overview" element={overviewContent} />
            <Route path="/cluster/containers" element={<ContainersView />} />
            <Route path="/cluster/topology" element={<TopologyView />} />
            <Route path="/cluster/servers" element={<ServersView />} />
            <Route path="/cluster/network" element={<NetworkView />} />
            <Route path="/cluster/applications" element={<ApplicationsView />} />
            <Route path="/cluster/storage" element={<StorageView />} />
            <Route path="/cluster/logs" element={<LogsView />} />
            <Route path="/cluster/configuration" element={<SettingsView />} />
            <Route path="/cluster/apps" element={<Navigate to="/cluster/applications" replace />} />
            <Route path="/cluster/settings" element={<Navigate to="/cluster/configuration" replace />} />
          </Routes>
        </div>
      </ShellLayout>
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        commands={paletteCommands}
        placeholder="Go to a view…"
      />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};
