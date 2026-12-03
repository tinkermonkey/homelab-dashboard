import { describe, it, expect } from 'vitest';
import type { Container, DOCKER_DATA, LAB_DATA } from '@homelab/shared';
import { buildTopology, drawnInterfaces } from './topology.js';
import { containerFor, type EdgeManifest } from './services.js';
import { emptyLabData } from '../lab-data.js';

const container = (name: string, over: Partial<Container> = {}): Container => ({
  id: name, name, image: name, tag: 'latest', state: 'running', health: 'healthy',
  uptime: 'Up 2 days', ports: [], mounts: [], networks: [], size: '', cpu: 0, mem: 0, ...over,
});

const docker: DOCKER_DATA = {
  hosts: [
    { id: 't5610', engine: '29', compose: '2', networks: [], volumes: [], containers: [
      container('caddy-caddy-1'),
      container('kibana'),
      container('conceptnet-api'),
      container('phone-home-tunnel-1'),
      container('phone-home-homelab-data-mcp-1'),
      container('phone-home-maps-mcp-1', { health: 'unhealthy' }),
      container('phone-home-ansible-executor-1'),
      container('ntopng'),
    ] },
    { id: 'hp7052', engine: '29', compose: '2', networks: [], volumes: [], containers: [container('homelab-dashboard')] },
  ],
};

const manifest: EdgeManifest = {
  domain: 'austinsand.com',
  hosts: {
    t5610: { lan_ip: '192.168.4.74', tailscale_ip: '100.104.222.123' },
    hp7052: { lan_ip: '192.168.0.72', tailscale_ip: null },
    'austins-mac-mini': { lan_ip: '192.168.0.246', tailscale_ip: '100.124.146.12' },
  },
  services: [
    { name: 'kibana', host: 't5610', ports: { port: 5601 } },
    { name: 'conceptnet_compose', host: 't5610', ports: { port: 8084 } },
    { name: 'homelab-dashboard', host: 'hp7052', ports: { port: 8080 } },
    { name: 'phone-home', host: 't5610', ports: { homelab_data_port: 3220, maps_port: 3232 } },
    { name: 'ansible-executor', host: 't5610', ports: { port: 3223 } },
    { name: 'ntopng', host: 't5610', ports: { port: 3000 } },
  ],
  applications: [{ name: 'ntopng', host: 't5610', port: 3000 }],
  caddy: {
    host: 't5610',
    container: 'caddy-caddy-1',
    vhosts: [
      { hostname: 'kibana.austinsand.com', listen: 'tailscale', service: 'kibana', upstream: 't5610:5601' },
      { hostname: 'dashboard.austinsand.com', listen: 'tailscale', service: 'homelab-dashboard', upstream: 'hp7052:8080' },
      { hostname: 'context-helpers.austinsand.com', listen: 'lan', service: null, upstream: '192.168.0.246:7123' },
      { hostname: 'matrix.austinsand.com', listen: 'tailscale', service: null, upstream: '192.168.0.117:8448' },
    ],
  },
  tunnels: [{
    name: 'phone-home', provider: 'cloudflare', host: 't5610', container: 'phone-home-tunnel-1',
    gateway: 'connectors.austinsand.com',
    routes: [
      { hostname: 'homelab-data-origin.austinsand.com', host: 't5610', port: 3220 },
      { hostname: 'maps-origin.austinsand.com', host: 't5610', port: 3232 },
      { hostname: 'ansible-origin.austinsand.com', host: 't5610', port: 3223 },
    ],
  }],
  tailnet: { hosts: ['t5610', 'austins-mac-mini'] },
};

function cluster(): LAB_DATA {
  const data = emptyLabData();
  data.gateway = { ...data.gateway, hostname: 'A Bigger Dream', status: 'online', downMbps: 3, upMbps: 1, clientsTotal: 46 };
  for (const s of data.servers) s.status = s.id === 'petit-cochon' ? 'offline' : 'ok';
  const t = data.servers.find(s => s.id === 't5610')!;
  t.interfaces = [
    { name: 'enp0s25', inMbps: 2, outMbps: 1 },
    { name: 'tailscale0', inMbps: 0.5, outMbps: 0.5 },
    { name: 'docker0', inMbps: 0, outMbps: 0 },
  ];
  return data;
}

const edge = (topo: ReturnType<typeof buildTopology>, kind: string, source: string, target: string) =>
  topo.edges.find(e => e.kind === kind && e.source === source && e.target === target);

describe('containerFor', () => {
  it('matches by name, by compose prefix, and through the alias table', () => {
    expect(containerFor(docker, 't5610', 'kibana')?.name).toBe('kibana');
    expect(containerFor(docker, 't5610', 'caddy')?.name).toBe('caddy-caddy-1');
    expect(containerFor(docker, 't5610', 'conceptnet_compose')?.name).toBe('conceptnet-api');
    expect(containerFor(docker, 't5610', 'phone-home', 'maps_port')?.name).toBe('phone-home-maps-mcp-1');
    expect(containerFor(docker, 't5610', 'nope')).toBeNull();
  });
});

describe('drawnInterfaces', () => {
  it('keeps busy NICs and the tailnet interface, and drops Docker bridges', () => {
    expect(drawnInterfaces([
      { name: 'en0', inMbps: 1, outMbps: 0 },
      { name: 'en1', inMbps: 0, outMbps: 0 },
      { name: 'br-07a491aaf3c8', inMbps: 5, outMbps: 5 },
      { name: 'docker0', inMbps: 0, outMbps: 0 },
      { name: 'tailscale0', inMbps: 0, outMbps: 0 },
    ]).map(i => i.name)).toEqual(['en0', 'tailscale0']);
  });

  it('keeps the busiest NIC when every NIC is idle', () => {
    expect(drawnInterfaces([
      { name: 'en1', inMbps: 0, outMbps: 0 },
      { name: 'en0', inMbps: 0, outMbps: 0 },
    ]).map(i => i.name)).toEqual(['en1']);
  });
});

describe('buildTopology', () => {
  const topo = buildTopology({ manifest, cluster: cluster(), docker, peers: { t5610: [{ org: 'Anthropic, PBC', bytes: 3_590_000 }] } });

  it('puts every node on a layer and every edge between known nodes', () => {
    const ids = new Set(topo.nodes.map(n => n.id));
    for (const e of topo.edges) {
      expect(ids.has(e.source)).toBe(true);
      expect(ids.has(e.target)).toBe(true);
    }
    expect(new Set(topo.edges.map(e => e.id)).size).toBe(topo.edges.length);
  });

  it('carries the WAN from the internet to the gateway with its throughput', () => {
    expect(edge(topo, 'wan', 'internet', 'gateway')).toMatchObject({ mbps: 4, label: '↓3 ↑1 Mbps' });
    expect(topo.nodes.find(n => n.id === 'gateway')).toMatchObject({ label: 'A Bigger Dream', status: 'ok' });
  });

  it('draws each host NIC off the gateway and the tailnet interface off Tailscale', () => {
    expect(edge(topo, 'link', 'gateway', 'if:t5610/enp0s25')).toMatchObject({ mbps: 3 });
    expect(edge(topo, 'attach', 'if:t5610/enp0s25', 'host:t5610')).toBeDefined();
    expect(edge(topo, 'tailnet', 'tailscale', 'if:t5610/tailscale0')).toMatchObject({ label: '100.104.222.123' });
    // A host without interface data hangs off the gateway (and the tailnet) directly
    expect(edge(topo, 'link', 'gateway', 'host:hp7052')).toBeDefined();
    expect(edge(topo, 'tailnet', 'tailscale', 'host:austins-mac-mini')).toBeDefined();
  });

  it('runs the Cloudflare tunnel to its connector, which proxies the tunnel\'s applications', () => {
    const cf = topo.nodes.find(n => n.id === 'cloudflare:phone-home');
    expect(cf).toMatchObject({ layer: 'edge', status: 'ok' });
    const connector = 'container:t5610/phone-home-tunnel-1';
    expect(edge(topo, 'tunnel', 'cloudflare:phone-home', connector)).toBeDefined();
    expect(edge(topo, 'proxies', connector, 'application:homelab-data-origin.austinsand.com')).toMatchObject({ label: 'Cloudflare tunnel' });
    expect(edge(topo, 'contains', 'application:homelab-data-origin.austinsand.com', 'container:t5610/phone-home-homelab-data-mcp-1')).toBeDefined();
    expect(edge(topo, 'contains', 'application:maps-origin.austinsand.com', 'container:t5610/phone-home-maps-mcp-1')).toBeDefined();
    // The connector belongs to no application, so its host runs it
    expect(edge(topo, 'runs', 'host:t5610', connector)).toBeDefined();
  });

  it('runs each application on its host, proxied by Caddy, with its containers under it', () => {
    const app = topo.nodes.find(n => n.id === 'application:kibana.austinsand.com');
    expect(app).toMatchObject({ label: 'kibana', kind: 'application', layer: 'application', status: 'ok', host: 't5610' });
    const caddy = 'container:t5610/caddy-caddy-1';
    expect(edge(topo, 'proxies', caddy, 'application:kibana.austinsand.com')).toMatchObject({ label: 'tailnet' });
    expect(edge(topo, 'runs', 'host:t5610', 'application:kibana.austinsand.com')).toBeDefined();
    expect(edge(topo, 'contains', 'application:kibana.austinsand.com', 'container:t5610/kibana')).toBeDefined();
    expect(edge(topo, 'runs', 'host:hp7052', 'application:dashboard.austinsand.com')).toBeDefined();
    expect(edge(topo, 'contains', 'application:dashboard.austinsand.com', 'container:hp7052/homelab-dashboard')).toBeDefined();
    // A container in an application hangs off the application only, not its host too
    expect(edge(topo, 'runs', 'host:t5610', 'container:t5610/kibana')).toBeUndefined();
    expect(edge(topo, 'runs', 'host:hp7052', 'container:hp7052/homelab-dashboard')).toBeUndefined();
    // Outside Docker, the host runs it with no containers; a LAN virtual host is proxied by Caddy too
    expect(edge(topo, 'runs', 'host:austins-mac-mini', 'application:context-helpers.austinsand.com')).toBeDefined();
    expect(topo.edges.some(e => e.kind === 'contains' && e.source === 'application:context-helpers.austinsand.com')).toBe(false);
    expect(edge(topo, 'proxies', caddy, 'application:context-helpers.austinsand.com')).toMatchObject({ label: 'LAN' });
    // An upstream no host has is still an application, with nothing serving it
    expect(topo.nodes.some(n => n.id === 'application:matrix.austinsand.com')).toBe(true);
    expect(topo.edges.some(e => e.target === 'application:matrix.austinsand.com' && e.kind !== 'proxies')).toBe(false);
  });

  it('runs a LAN-only application on its host, with no proxy in front', () => {
    const app = topo.nodes.find(n => n.id === 'application:t5610/ntopng');
    expect(app).toMatchObject({ label: 'ntopng', layer: 'application', host: 't5610', description: 'Reached on the LAN at 192.168.4.74:3000, with no hostname.' });
    expect(app?.metadata.hostname).toBeUndefined();
    expect(edge(topo, 'runs', 'host:t5610', 'application:t5610/ntopng')).toBeDefined();
    expect(edge(topo, 'contains', 'application:t5610/ntopng', 'container:t5610/ntopng')).toBeDefined();
    expect(topo.edges.some(e => e.kind === 'proxies' && e.target === 'application:t5610/ntopng')).toBe(false);
  });

  it('takes container health from Docker and host status from metrics', () => {
    expect(topo.nodes.find(n => n.id === 'container:t5610/phone-home-maps-mcp-1')?.status).toBe('err');
    expect(topo.nodes.find(n => n.id === 'host:petit-cochon')?.status).toBe('offline');
  });

  it('shows what each host reaches outside the homelab', () => {
    expect(topo.nodes.find(n => n.id === 'ext:Anthropic, PBC')).toMatchObject({ layer: 'external' });
    expect(edge(topo, 'traffic', 'host:t5610', 'ext:Anthropic, PBC')).toMatchObject({ bytes: 3_590_000, label: '3.6 MB / 24h' });
  });

  it('still draws the live parts without a manifest', () => {
    const live = buildTopology({ manifest: null, cluster: cluster(), docker, peers: {} });
    expect(live.nodes.some(n => n.kind === 'cloudflare' || n.kind === 'tailscale')).toBe(false);
    expect(live.nodes.some(n => n.id === 'host:t5610')).toBe(true);
    expect(live.nodes.some(n => n.id === 'container:t5610/kibana')).toBe(true);
    expect(live.nodes.some(n => n.kind === 'application')).toBe(false);
    // With no applications, every container hangs off its host
    expect(edge(live, 'runs', 'host:t5610', 'container:t5610/kibana')).toBeDefined();
  });
});
