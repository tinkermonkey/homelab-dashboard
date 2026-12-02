import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';

// The shell is what's under test: stub the data hooks and the routed views.
vi.mock('./hooks/useAPI', () => ({
  useCluster: () => ({
    data: { cluster: { name: 'asgard', domain: 'local', location: '', lastSync: new Date().toISOString() }, servers: [], containers: [] },
    isLoading: false,
    error: null,
    refetch: vi.fn(),
  }),
  useStatus: () => ({ data: undefined, error: null }),
  useApplications: () => ({ data: undefined, error: null }),
}));
vi.mock('./components/overview/OverviewView', () => ({ OverviewView: () => <div>overview view</div> }));
vi.mock('./components/containers/ContainersView', () => ({ ContainersView: () => <div>containers view</div> }));
vi.mock('./components/topology/TopologyView', () => ({ TopologyView: () => <div>topology view</div> }));
vi.mock('./components/network/NetworkView', () => ({ NetworkView: () => <div>network view</div> }));
vi.mock('./components/servers/ServersView', () => ({ ServersView: () => <div>servers view</div> }));
vi.mock('./components/applications/ApplicationsView', () => ({ ApplicationsView: () => <div>applications view</div> }));
vi.mock('./components/storage/StorageView', () => ({ StorageView: () => <div>storage view</div> }));
vi.mock('./components/logs/LogsView', () => ({ LogsView: () => <div>logs view</div> }));
vi.mock('./components/settings/SettingsView', () => ({ SettingsView: () => <div>settings view</div> }));

import { App } from './App';

describe('App shell', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, '', '/cluster/overview');
  });

  it('renders the routed view inside the shell with the cluster as its title', () => {
    render(<App />);
    expect(screen.getByText('overview view')).toBeTruthy();
    expect(screen.getAllByText('asgard').length).toBeGreaterThan(0);
  });

  it('opens the command palette on ⌘K and navigates to the chosen view', () => {
    render(<App />);
    fireEvent.keyDown(window, { key: 'k', metaKey: true });
    const input = screen.getByPlaceholderText('Go to a view…');
    fireEvent.change(input, { target: { value: 'Topology' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('topology view')).toBeTruthy();
    expect(window.location.pathname).toBe('/cluster/topology');
  });

  it('persists the sidebar collapse toggle', () => {
    const { container } = render(<App />);
    const toggle = within(container).getByRole('button', { name: /collapse/i });
    fireEvent.click(toggle);
    expect(JSON.parse(localStorage.getItem('sidebarCollapsed') ?? 'false')).toBe(true);
  });
});
