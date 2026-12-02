import type {
  Container, DOCKER_DATA, InterfaceStat, LAB_DATA, TopologyEdge, TopologyNode, TopologyStatus, TOPOLOGY_DATA,
} from '@homelab/shared';
import { containerState } from './metrics-transformer.js';

// The edge manifest the homelab's Ansible role writes (topology/edge.json):
// what no live source reports — Caddy's virtual hosts, the Cloudflare tunnel's
// routes, the tailnet and the service map.
export interface EdgeManifest {
  domain: string;
  hosts: Record<string, { lan_ip: string; tailscale_ip: string | null }>;
  services: Array<{ name: string; host: string; ports: Record<string, number> }>;
  caddy: {
    host: string;
    container: string;
    vhosts: Array<{ hostname: string; listen: 'tailscale' | 'lan'; service: string | null; upstream: string | null }>;
  };
  tunnels: Array<{
    name: string;
    provider: 'cloudflare';
    host: string;
    container: string;
    gateway: string;
    routes: Array<{ hostname: string; host: string; port: number | null }>;
  }>;
  tailnet: { hosts: string[] };
}

export interface TopologyInputs {
  manifest: EdgeManifest | null;
  cluster: LAB_DATA | null;
  docker: DOCKER_DATA | null;
  // External networks each host talked to in the last 24 h (ElastiFlow)
  peers: Record<string, Array<{ org: string; bytes: number }>>;
  now?: number;
}

// Services whose container name doesn't follow from the service name, keyed
// by service, or by "service:port key" for a service with several servers.
const SERVICE_CONTAINER: Record<string, string> = {
  conceptnet_compose: 'conceptnet-api',
  'phone-home:homelab_data_port': 'phone-home-homelab-data-mcp-1',
  'phone-home:maps_port': 'phone-home-maps-mcp-1',
  'ansible-executor': 'phone-home-ansible-executor-1',
  infisical: 'infisical-infisical-1',
  otel_gateway: 'otel-gateway',
  caddy: 'caddy-caddy-1',
};

const norm = (s: string) => s.toLowerCase().replace(/_/g, '-');

export function containerFor(docker: DOCKER_DATA | null, host: string, service: string, portKey?: string): Container | null {
  const containers = docker?.hosts.find(h => h.id === host)?.containers ?? [];
  const alias = (portKey && SERVICE_CONTAINER[`${service}:${portKey}`]) ?? SERVICE_CONTAINER[service];
  if (alias) return containers.find(c => c.name === alias) ?? null;
  const svc = norm(service);
  return containers.find(c => norm(c.name) === svc)
    ?? containers.find(c => norm(c.name).startsWith(`${svc}-`))
    ?? null;
}

export function containerStatus(c: Container): TopologyStatus {
  const state = containerState(c);
  if (state === 'running') return 'ok';
  if (state === 'degraded' || state === 'updating') return 'warn';
  if (state === 'stopped') return 'offline';
  return 'err';
}

const appId = (host: string, name: string) => `app:${host}/${name}`;
const mbps = (v: number) => Math.round(v * 100) / 100;
const fmtMbps = (v: number) => `${mbps(v)} Mbps`;
const fmtBytes = (b: number) =>
  b >= 1e9 ? `${(b / 1e9).toFixed(1)} GB` : b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} kB`;

const PHYSICAL = /^(en\d+|enp\w+|eno\d+|eth\d+|wlan\d+|wlp\w+)$/;
const DOCKER_BRIDGE = /^(docker\d+|br-\w+)$/;

// Interfaces worth drawing: NICs that carry traffic (a Mac lists eight en*
// ports, most of them idle; the busiest stays even when all are idle) and the
// tailnet interface. Docker bridges are counted on the host instead: their
// names are hashes that mean nothing on a diagram.
export function drawnInterfaces(ifaces: InterfaceStat[]): InterfaceStat[] {
  const nics = ifaces.filter(i => PHYSICAL.test(i.name));
  const busy = nics.filter(i => i.inMbps + i.outMbps > 0);
  const busiest = [...nics].sort((a, b) => (b.inMbps + b.outMbps) - (a.inMbps + a.outMbps))[0];
  const keep = busy.length > 0 ? busy : busiest ? [busiest] : [];
  return [...keep, ...ifaces.filter(i => i.name.startsWith('tailscale'))];
}

export function buildTopology({ manifest, cluster, docker, peers, now = Date.now() }: TopologyInputs): TOPOLOGY_DATA {
  const nodes: TopologyNode[] = [];
  const edges: TopologyEdge[] = [];
  const ids = new Set<string>();
  const addNode = (n: TopologyNode) => { if (!ids.has(n.id)) { ids.add(n.id); nodes.push(n); } };
  const addEdge = (e: Omit<TopologyEdge, 'id'>) => {
    if (!ids.has(e.source) || !ids.has(e.target)) return;
    edges.push({ id: `${e.kind}:${e.source}->${e.target}`, ...e });
  };

  // Internet and the UDM gateway
  const gw = cluster?.gateway;
  addNode({ id: 'internet', label: 'Internet', kind: 'internet', layer: 'internet', status: 'unknown', metadata: {} });
  addNode({
    id: 'gateway',
    label: gw?.hostname || 'UDM Pro',
    kind: 'gateway',
    layer: 'gateway',
    status: !gw ? 'unknown' : gw.status === 'online' ? 'ok' : gw.status === 'degraded' ? 'warn' : 'err',
    description: 'UniFi Dream Machine Pro: the router and firewall every LAN host goes through.',
    metadata: {
      ...(gw?.isp ? { isp: gw.isp } : {}),
      ...(gw?.publicIp ? { 'public ip': gw.publicIp } : {}),
      ...(gw ? { ping: `${gw.pingMs} ms`, clients: String(gw.clientsTotal ?? '—') } : {}),
      ...(gw?.cpuPct != null ? { cpu: `${gw.cpuPct}%` } : {}),
    },
  });
  addEdge({
    source: 'internet', target: 'gateway', kind: 'wan',
    mbps: gw ? mbps(gw.downMbps + gw.upMbps) : undefined,
    label: gw ? `↓${gw.downMbps} ↑${gw.upMbps} Mbps` : undefined,
  });

  // Hosts, their interfaces, and the containers they run
  for (const server of cluster?.servers ?? []) {
    const hostId = `host:${server.id}`;
    addNode({
      id: hostId,
      label: server.id,
      kind: 'host',
      layer: 'host',
      status: server.status === 'offline' ? 'offline' : server.status === 'err' ? 'err' : server.status === 'warn' ? 'warn' : 'ok',
      host: server.id,
      description: `${server.role} host${server.os ? ` · ${server.os}` : ''}`,
      metadata: server.status === 'offline'
        ? { ip: server.ip, 'last seen': server.lastSeen ?? 'never' }
        : {
            ip: server.ip,
            cpu: `${server.cpu.v}%`,
            mem: `${server.mem.v}%`,
            disk: `${server.disk.v}%`,
            containers: String(server.containers),
            'docker bridges': String(server.interfaces.filter(i => DOCKER_BRIDGE.test(i.name)).length),
          },
    });

    const drawn = drawnInterfaces(server.interfaces);
    for (const iface of drawn) {
      const ifId = `if:${server.id}/${iface.name}`;
      const total = iface.inMbps + iface.outMbps;
      addNode({
        id: ifId,
        label: `${server.id} · ${iface.name}`,
        kind: 'interface',
        layer: 'interface',
        status: server.status === 'offline' ? 'offline' : 'ok',
        host: server.id,
        description: PHYSICAL.test(iface.name) ? 'LAN interface' : 'Tailscale interface',
        metadata: { in: fmtMbps(iface.inMbps), out: fmtMbps(iface.outMbps) },
      });
      addEdge({ source: ifId, target: hostId, kind: 'attach', mbps: mbps(total) });
      if (PHYSICAL.test(iface.name)) {
        addEdge({ source: 'gateway', target: ifId, kind: 'link', mbps: mbps(total), label: fmtMbps(total) });
      }
    }
    // A host with no interface data still hangs off the gateway
    if (!drawn.some(i => PHYSICAL.test(i.name))) {
      addEdge({ source: 'gateway', target: hostId, kind: 'link' });
    }

    for (const c of docker?.hosts.find(h => h.id === server.id)?.containers ?? []) {
      addNode({
        id: appId(server.id, c.name),
        label: c.name,
        kind: 'app',
        layer: 'app',
        status: containerStatus(c),
        host: server.id,
        description: `${c.image}:${c.tag}`,
        metadata: { state: c.uptime, health: c.health, ...(c.ports.length ? { ports: c.ports.join(', ') } : {}) },
      });
      addEdge({ source: hostId, target: appId(server.id, c.name), kind: 'runs' });
    }

    for (const p of peers[server.id] ?? []) {
      const destId = `ext:${p.org}`;
      addNode({ id: destId, label: p.org, kind: 'destination', layer: 'external', status: 'unknown', metadata: {} });
      addEdge({ source: hostId, target: destId, kind: 'traffic', bytes: p.bytes, label: `${fmtBytes(p.bytes)} / 24h` });
    }
  }

  if (manifest) {
    const lanToHost = new Map(Object.entries(manifest.hosts).map(([h, v]) => [v.lan_ip, h]));
    const resolveUpstream = (upstream: string | null, service: string | null) => {
      if (service) {
        const svc = manifest.services.find(s => s.name === service);
        if (svc) {
          const c = containerFor(docker, svc.host, service);
          return c ? appId(svc.host, c.name) : `host:${svc.host}`;
        }
      }
      if (!upstream) return null;
      const [addr] = upstream.split(':');
      const host = manifest.hosts[addr] ? addr : lanToHost.get(addr);
      return host ? `host:${host}` : null;
    };

    // Cloudflare tunnels: Cloudflare's edge → the connector container → origins
    for (const t of manifest.tunnels) {
      const cfId = `cloudflare:${t.name}`;
      const connector = docker?.hosts.find(h => h.id === t.host)?.containers.find(c => c.name === t.container) ?? null;
      addNode({
        id: cfId,
        label: `Cloudflare · ${t.gateway}`,
        kind: 'cloudflare',
        layer: 'edge',
        status: connector ? containerStatus(connector) : 'unknown',
        description: `Cloudflare tunnel "${t.name}": the connectors gateway reaches the homelab through ${t.container} on ${t.host}, which dials out (no inbound port).`,
        metadata: { routes: String(t.routes.length), connector: `${t.host}/${t.container}` },
      });
      addEdge({ source: 'internet', target: cfId, kind: 'wan' });
      const connectorId = appId(t.host, t.container);
      addEdge({ source: cfId, target: connectorId, kind: 'tunnel', label: 'tunnel' });
      for (const r of t.routes) {
        const svc = manifest.services.find(s => s.host === r.host && Object.values(s.ports).includes(r.port ?? -1));
        const portKey = svc ? Object.entries(svc.ports).find(([, v]) => v === r.port)?.[0] : undefined;
        const c = svc ? containerFor(docker, r.host, svc.name, portKey) : null;
        addEdge({
          source: connectorId,
          target: c ? appId(r.host, c.name) : `host:${r.host}`,
          kind: 'route',
          label: r.hostname.split('.')[0],
        });
      }
    }

    // Tailscale: the tailnet reaches each member host; Caddy serves the
    // homelab's *.domain names on t5610's tailnet (or LAN) address
    addNode({
      id: 'tailscale',
      label: 'Tailscale',
      kind: 'tailscale',
      layer: 'edge',
      status: 'unknown',
      description: 'The tailnet: private WireGuard mesh between member devices.',
      metadata: { members: String(manifest.tailnet.hosts.length) },
    });
    addEdge({ source: 'internet', target: 'tailscale', kind: 'wan' });
    for (const h of manifest.tailnet.hosts) {
      const tsIf = `if:${h}/tailscale0`;
      addEdge({
        source: 'tailscale',
        target: ids.has(tsIf) ? tsIf : `host:${h}`,
        kind: 'tailnet',
        label: manifest.hosts[h]?.tailscale_ip ?? undefined,
      });
    }

    const caddy = containerFor(docker, manifest.caddy.host, 'caddy');
    if (caddy) {
      const caddyId = appId(manifest.caddy.host, caddy.name);
      for (const v of manifest.caddy.vhosts) {
        const target = resolveUpstream(v.upstream, v.service);
        if (target) addEdge({ source: caddyId, target, kind: 'route', label: v.hostname.split('.')[0] });
      }
    }
  }

  // Edges whose endpoints are both known; drop duplicate ids
  const seen = new Set<string>();
  const unique = edges.filter(e => (seen.has(e.id) ? false : (seen.add(e.id), true)));

  return { nodes, edges: unique, generatedAt: new Date(now).toISOString() };
}
