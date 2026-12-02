import type { Container, DOCKER_DATA, TopologyStatus } from '@homelab/shared';
import { containerState } from './metrics-transformer.js';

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
