import type {
  Application, ApplicationAccess, Container, DOCKER_DATA, LAB_DATA, TopologyStatus,
} from '@homelab/shared';
import { containerState } from './metrics-transformer.js';
import { containerFor, containerStatus } from './services.js';
import type { EdgeManifest } from './topology.js';

// Applications are what people reach: every hostname in the edge manifest
// (Caddy's virtual hosts and the Cloudflare tunnel's routes), resolved to the
// host and container that serve it. Without a manifest there are none.

export interface ApplicationInputs {
  manifest: EdgeManifest | null;
  cluster: LAB_DATA | null;
  docker: DOCKER_DATA | null;
}

// Docker's own networks say nothing about which Compose project a container is in
const SHARED_NETWORKS = new Set(['bridge', 'host', 'none']);

// The containers on a container's Compose network (a project's containers
// share <project> or <project>_default), itself excluded.
function neighbours(docker: DOCKER_DATA | null, host: string, primary: Container): Container[] {
  const nets = new Set(primary.networks.filter(n => !SHARED_NETWORKS.has(n)));
  return (docker?.hosts.find(h => h.id === host)?.containers ?? [])
    .filter(c => c.name !== primary.name && c.networks.some(n => nets.has(n)))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function buildApplications({ manifest, cluster, docker }: ApplicationInputs): Application[] {
  if (!manifest) return [];
  const lanToHost = new Map(Object.entries(manifest.hosts).map(([h, v]) => [v.lan_ip, h]));
  const hostStatus = (host: string | null): TopologyStatus => {
    const server = host ? cluster?.servers.find(s => s.id === host) : undefined;
    if (!server) return 'unknown';
    // A host that reports in but runs the service natively: up as far as we can tell
    return server.status === 'offline' ? 'offline' : 'unknown';
  };

  interface Found { hostname: string; access: ApplicationAccess; host: string | null; upstream: string | null; primary: Container | null }
  const found: Found[] = [];
  const app = (hostname: string, access: ApplicationAccess, host: string | null, upstream: string | null, primary: Container | null) =>
    found.push({ hostname, access, host, upstream, primary });

  for (const v of manifest.caddy.vhosts) {
    const svc = v.service ? manifest.services.find(s => s.name === v.service) : undefined;
    if (svc) {
      app(v.hostname, v.listen, svc.host, v.upstream, containerFor(docker, svc.host, svc.name));
      continue;
    }
    const addr = v.upstream?.split(':')[0] ?? '';
    const host = manifest.hosts[addr] ? addr : lanToHost.get(addr) ?? null;
    app(v.hostname, v.listen, host, v.upstream, null);
  }

  for (const t of manifest.tunnels) {
    for (const r of t.routes) {
      const svc = manifest.services.find(s => s.host === r.host && Object.values(s.ports).includes(r.port ?? -1));
      const portKey = svc ? Object.entries(svc.ports).find(([, p]) => p === r.port)?.[0] : undefined;
      const c = svc ? containerFor(docker, r.host, svc.name, portKey) : null;
      const lanIp = manifest.hosts[r.host]?.lan_ip;
      app(r.hostname, 'cloudflare', r.host, r.port && lanIp ? `${lanIp}:${r.port}` : null, c);
    }
  }

  // The containers behind an application: its serving container, and the rest
  // of its Compose project when that project serves only this application
  // (conceptnet's database, kibana's elasticsearch). A project that serves
  // several (phone-home's MCP servers) shows each one's own container only.
  const serving = new Set(found.flatMap(f => (f.primary && f.host ? [`${f.host}/${f.primary.name}`] : [])));
  const containersFor = (f: Found) => {
    if (!f.primary || !f.host) return [];
    const host = f.host;
    const rest = neighbours(docker, host, f.primary);
    const shared = rest.some(c => serving.has(`${host}/${c.name}`));
    return [f.primary, ...(shared ? [] : rest)].map(c => ({ name: c.name, host, state: containerState(c) }));
  };

  // One entry per hostname, in name order
  const seen = new Set<string>();
  return found
    .filter(f => (seen.has(f.hostname) ? false : (seen.add(f.hostname), true)))
    .map((f): Application => ({
      hostname: f.hostname,
      name: f.hostname.split('.')[0],
      access: f.access,
      host: f.host,
      upstream: f.upstream,
      status: f.primary ? containerStatus(f.primary) : hostStatus(f.host),
      containers: containersFor(f),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
