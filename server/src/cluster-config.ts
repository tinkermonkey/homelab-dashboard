// Import config for its dotenv side-effect AND values: this module is imported
// (via lab-data) before index.ts imports config.js, so reading process.env
// directly here would run BEFORE dotenv loaded the .env and always fall back to
// defaults. Sourcing from `config` guarantees dotenv has populated the env.
import { config } from './config.js';

export interface ServerSpec {
  id: string;
  role: 'compute' | 'network' | 'workstation';
  mark: string;
  hostname: string;
  // Fallback LAN IP. The live one comes from Metricbeat's host.ip.
  ip: string;
  // Extra addresses the host's traffic shows up under in ElastiFlow, which sees
  // flows at the UDM. t5610 sits behind a second router that NATs it to
  // 192.168.0.216 (lan_egress_ip in the homelab repo's host_vars).
  flowIps?: string[];
  metricsHostname: string | null; // null = no metricbeat instance
}

export const CLUSTER_CONFIG = {
  name: config.clusterName,
  location: config.clusterLocation,
  domain: config.clusterDomain,
};

export const SERVER_REGISTRY: ServerSpec[] = [
  {
    id: 't5610',
    role: 'compute',
    mark: 'T5',
    hostname: 't5610',
    ip: '192.168.4.74',
    flowIps: ['192.168.0.216'],
    metricsHostname: 't5610',
  },
  {
    id: 'petit-cochon',
    role: 'compute',
    mark: 'PC',
    hostname: 'petit-cochon',
    ip: '192.168.0.245',
    metricsHostname: 'petit-cochon',
  },
  {
    id: 'hp7052',
    role: 'network',
    mark: 'HP',
    hostname: 'hp7052',
    ip: '192.168.0.72',
    metricsHostname: 'hp7052',
  },
  {
    id: 'austins-mac-mini',
    role: 'workstation',
    mark: 'MM',
    hostname: 'austins-mac-mini', // GAP: UDM client hostname for uptime match — refine if needed
    ip: '192.168.0.246',
    // macOS Metricbeat ships host.name as the FQDN (.local), unlike the Linux hosts.
    metricsHostname: 'austins-mac-mini.local',
  },
];
