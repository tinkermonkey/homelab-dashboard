import type {
  DOCKER_DATA, InterfaceStat, LAB_DATA, TopologyEdge, TopologyNode, TOPOLOGY_DATA,
} from '@homelab/shared';
import { containerFor, containerStatus } from './services.js';
import { buildApplications } from './applications.js';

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

const containerId = (host: string, name: string) => `container:${host}/${name}`;
const applicationId = (hostname: string) => `application:${hostname}`;
const mbps = (v: number) => Math.round(v * 100) / 100;
const fmtMbps = (v: number) => `${mbps(v)} Mbps`;
const fmtBytes = (b: number) =>
  b >= 1e9 ? `${(b / 1e9).toFixed(1)} GB` : b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} kB`;

const ACCESS = { cloudflare: 'Cloudflare tunnel', tailscale: 'tailnet', lan: 'LAN' } as const;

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
        id: containerId(server.id, c.name),
        label: c.name,
        kind: 'container',
        layer: 'container',
        status: containerStatus(c),
        host: server.id,
        description: `${c.image}:${c.tag}`,
        metadata: { state: c.uptime, health: c.health, ...(c.ports.length ? { ports: c.ports.join(', ') } : {}) },
      });
      addEdge({ source: hostId, target: containerId(server.id, c.name), kind: 'runs' });
    }

    for (const p of peers[server.id] ?? []) {
      const destId = `ext:${p.org}`;
      addNode({ id: destId, label: p.org, kind: 'destination', layer: 'external', status: 'unknown', metadata: {} });
      addEdge({ source: hostId, target: destId, kind: 'traffic', bytes: p.bytes, label: `${fmtBytes(p.bytes)} / 24h` });
    }
  }

  if (manifest) {
    // Cloudflare tunnels: Cloudflare's edge → the connector container, which
    // proxies the tunnel's hostnames (the applications, below)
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
      const connectorId = containerId(t.host, t.container);
      addEdge({ source: cfId, target: connectorId, kind: 'tunnel', label: 'tunnel' });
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

    // Applications: each hostname, proxied by Caddy or the tunnel's connector
    // and served by its containers (or its host, outside Docker)
    const caddy = containerFor(docker, manifest.caddy.host, 'caddy');
    const proxyOf = (hostname: string): string | null => {
      const t = manifest.tunnels.find(x => x.routes.some(r => r.hostname === hostname));
      if (t) return containerId(t.host, t.container);
      return caddy ? containerId(manifest.caddy.host, caddy.name) : null;
    };
    for (const a of buildApplications({ manifest, cluster, docker })) {
      const id = applicationId(a.hostname);
      addNode({
        id,
        label: a.name,
        kind: 'application',
        layer: 'application',
        status: a.status,
        ...(a.host ? { host: a.host } : {}),
        description: `${a.hostname}, reached through ${ACCESS[a.access]}.`,
        metadata: {
          hostname: a.hostname,
          'reached through': ACCESS[a.access],
          ...(a.upstream ? { upstream: a.upstream } : {}),
          containers: a.containers.length ? a.containers.map(c => c.name).join(', ') : 'not in Docker',
        },
      });
      const proxy = proxyOf(a.hostname);
      if (proxy) addEdge({ source: proxy, target: id, kind: 'proxies', label: ACCESS[a.access] });
      for (const c of a.containers) addEdge({ source: containerId(c.host, c.name), target: id, kind: 'serves' });
      if (a.containers.length === 0 && a.host) addEdge({ source: `host:${a.host}`, target: id, kind: 'serves' });
    }
  }

  // Edges whose endpoints are both known; drop duplicate ids
  const seen = new Set<string>();
  const unique = edges.filter(e => (seen.has(e.id) ? false : (seen.add(e.id), true)));

  return { nodes, edges: unique, generatedAt: new Date(now).toISOString() };
}
