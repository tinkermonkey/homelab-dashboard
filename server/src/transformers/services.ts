import type { Container, DOCKER_DATA, TopologyStatus } from '@homelab/shared';
import { containerState } from './metrics-transformer.js';

// The edge manifest the homelab's Ansible role writes (topology/edge.json):
// what no live source reports — the applications, Caddy's virtual hosts, the
// Cloudflare tunnel's routes, the tailnet and the service map.
export interface EdgeManifest {
  domain: string;
  hosts: Record<string, { lan_ip: string; tailscale_ip: string | null }>;
  services: Array<{ name: string; host: string; ports: Record<string, number> }>;
  // The services the homelab declares as applications, with or without a
  // hostname (manifests written before this field have none)
  applications?: Array<{ name: string; host: string; port: number | null }>;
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

// Resolving the edge manifest's services to the containers that run them,
// shared by the topology and the applications list.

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
