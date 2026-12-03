import { describe, it, expect } from 'vitest';
import type { Container, DOCKER_DATA, LAB_DATA } from '@homelab/shared';
import { buildApplications } from './applications.js';
import type { EdgeManifest } from './services.js';
import { emptyLabData } from '../lab-data.js';

const container = (name: string, networks: string[], over: Partial<Container> = {}): Container => ({
  id: name, name, image: name, tag: 'latest', state: 'running', health: 'healthy',
  uptime: 'Up 2 days', ports: [], mounts: [], networks, size: '', cpu: 0, mem: 0, ...over,
});

const docker: DOCKER_DATA = {
  hosts: [
    { id: 't5610', engine: '29', compose: '2', networks: [], volumes: [], containers: [
      container('kibana', ['elastic']),
      container('elasticsearch', ['elastic']),
      container('phone-home-tunnel-1', ['phone-home']),
      container('phone-home-maps-mcp-1', ['phone-home'], { health: 'unhealthy' }),
      container('phone-home-homelab-data-mcp-1', ['phone-home']),
      container('docker-socket-proxy', ['bridge']),
    ] },
    { id: 'hp7052', engine: '29', compose: '2', networks: [], volumes: [], containers: [
      container('homelab-dashboard', ['homelab-dashboard']),
      container('infisical-infisical-1', ['infisical_default']),
      container('infisical-db-1', ['infisical_default']),
      container('infisical-redis-1', ['infisical_default']),
    ] },
  ],
};

const manifest: EdgeManifest = {
  domain: 'austinsand.com',
  hosts: {
    t5610: { lan_ip: '192.168.4.74', tailscale_ip: '100.104.222.123' },
    hp7052: { lan_ip: '192.168.0.72', tailscale_ip: null },
    'petit-cochon': { lan_ip: '192.168.0.245', tailscale_ip: null },
  },
  services: [
    { name: 'kibana', host: 't5610', ports: { port: 5601 } },
    { name: 'homelab-dashboard', host: 'hp7052', ports: { port: 8080 } },
    { name: 'switchyard', host: 'petit-cochon', ports: { port: 8000 } },
    { name: 'phone-home', host: 't5610', ports: { homelab_data_port: 3220, maps_port: 3232 } },
    { name: 'infisical', host: 'hp7052', ports: { port: 8888 } },
  ],
  applications: [
    // Declared and reached at a hostname: still one application
    { name: 'kibana', host: 't5610', port: 5601 },
    // Declared with no hostname: LAN-only
    { name: 'infisical', host: 'hp7052', port: 8888 },
  ],
  caddy: {
    host: 't5610',
    container: 'caddy-caddy-1',
    vhosts: [
      { hostname: 'kibana.austinsand.com', listen: 'tailscale', service: 'kibana', upstream: 't5610:5601' },
      { hostname: 'dashboard.austinsand.com', listen: 'tailscale', service: 'homelab-dashboard', upstream: 'hp7052:8080' },
      { hostname: 'switchyard.austinsand.com', listen: 'tailscale', service: 'switchyard', upstream: 'petit-cochon:8000' },
      { hostname: 'context-helpers.austinsand.com', listen: 'lan', service: null, upstream: '192.168.0.72:7123' },
      { hostname: 'matrix.austinsand.com', listen: 'tailscale', service: null, upstream: '192.168.0.117:8448' },
    ],
  },
  tunnels: [{
    name: 'phone-home', provider: 'cloudflare', host: 't5610', container: 'phone-home-tunnel-1',
    gateway: 'connectors.austinsand.com',
    routes: [
      { hostname: 'maps-origin.austinsand.com', host: 't5610', port: 3232 },
      { hostname: 'homelab-data-origin.austinsand.com', host: 't5610', port: 3220 },
    ],
  }],
  tailnet: { hosts: ['t5610'] },
};

function cluster(): LAB_DATA {
  const data = emptyLabData();
  for (const s of data.servers) s.status = s.id === 'petit-cochon' ? 'offline' : 'ok';
  return data;
}

describe('buildApplications', () => {
  const apps = buildApplications({ manifest, cluster: cluster(), docker });
  const byName = (name: string) => apps.find(a => a.name === name)!;

  it('lists every hostname and declared application once, by name', () => {
    expect(apps.map(a => a.name)).toEqual(['context-helpers', 'dashboard', 'homelab-data-origin', 'infisical', 'kibana', 'maps-origin', 'matrix', 'switchyard']);
    expect(byName('kibana')).toMatchObject({ id: 'kibana.austinsand.com', hostname: 'kibana.austinsand.com' });
  });

  it('reaches a declared application without a hostname on the LAN, with its Compose project', () => {
    expect(byName('infisical')).toMatchObject({
      id: 'hp7052/infisical', hostname: null, access: 'lan', host: 'hp7052', upstream: '192.168.0.72:8888', status: 'ok',
    });
    expect(byName('infisical').containers.map(c => c.name)).toEqual(['infisical-infisical-1', 'infisical-db-1', 'infisical-redis-1']);
  });

  it('says how each is reached', () => {
    expect(byName('kibana').access).toBe('tailscale');
    expect(byName('context-helpers').access).toBe('lan');
    expect(byName('maps-origin')).toMatchObject({ access: 'cloudflare', host: 't5610', upstream: '192.168.4.74:3232' });
  });

  it('maps an application to its serving container and, alone in its project, its Compose neighbours', () => {
    expect(byName('kibana')).toMatchObject({ host: 't5610', status: 'ok' });
    expect(byName('kibana').containers.map(c => c.name)).toEqual(['kibana', 'elasticsearch']);
    // The tunnel route lands on the maps server, which is unhealthy
    expect(byName('maps-origin').status).toBe('err');
    // phone-home serves several applications, so each shows only its own server
    expect(byName('maps-origin').containers).toEqual([{ name: 'phone-home-maps-mcp-1', host: 't5610', state: 'failed' }]);
    expect(byName('homelab-data-origin').containers.map(c => c.name)).toEqual(['phone-home-homelab-data-mcp-1']);
  });

  it('falls back to the host when no container serves it', () => {
    expect(byName('switchyard')).toMatchObject({ host: 'petit-cochon', status: 'offline', containers: [] });
    // A LAN upstream on a known host that runs it outside Docker
    expect(byName('context-helpers')).toMatchObject({ host: 'hp7052', status: 'unknown' });
    // An address the manifest doesn't know
    expect(byName('matrix')).toMatchObject({ host: null, status: 'unknown', upstream: '192.168.0.117:8448' });
  });

  it('has no applications without a manifest', () => {
    expect(buildApplications({ manifest: null, cluster: cluster(), docker })).toEqual([]);
  });
});
