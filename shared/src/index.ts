// Cluster data
export interface Metric {
  v: number;
  hist: number[];
}

export interface MetricWithUnits extends Metric {
  used: string;
  total: string;
  unit: 'GB' | 'TB';
}

export interface InterfaceStat {
  name: string;
  inMbps: number;
  outMbps: number;
}

export interface Server {
  id: string;
  // What the host is for: the primary server, the network-services host, a workstation
  role: 'compute' | 'network' | 'workstation';
  mark: string;
  hostname: string;
  ip: string;
  os: string; // operating system from Metricbeat host.os, e.g. "Ubuntu 24.04"
  uptime: string;
  // offline: no Metricbeat sample in the last few minutes
  status: 'ok' | 'warn' | 'err' | 'offline';
  lastSeen: string | null; // ISO time of the newest Metricbeat sample
  cpu: Metric;
  mem: MetricWithUnits;
  disk: MetricWithUnits;
  net: Metric & { down: string; up: string; unit: 'Mbps' };
  // Network interfaces with their current throughput (Metricbeat system/network)
  interfaces: InterfaceStat[];
  load: string;
  containers: number;
}

export interface Gateway {
  isp: string;
  publicIp: string;
  hostname: string;
  status: 'online' | 'degraded' | 'offline';
  statusFor: string;
  asn: string;
  pingMs: number;
  downMbps: number;
  upMbps: number;
  // WAN throughput samples (Mbps) the server has taken from the UDM since it
  // started, up to the last 30 minutes. The UDM API keeps no history.
  downHist: number[];
  upHist: number[];
  // The UDM's own last speedtest
  speedtestDownMbps?: number;
  speedtestUpMbps?: number;
  speedtestAt?: string; // ISO time
  // Remote-user VPN on the UDM itself (the homelab's VPN is Tailscale, not this)
  vpnPeers: number;
  vpnPeersActive: number;
  // Optional fields populated when UDM is reachable (no extra API call)
  cpuPct?: number;
  memPct?: number;
  wwwLatencyMs?: number;
  wlanStatus?: 'ok' | 'warn' | 'error';
  lanStatus?: 'ok' | 'warn' | 'error';
  clientsTotal?: number;
}

// A container from the Docker inventory (list_containers), summarised.
export interface ContainerSummary {
  id: string; // container name
  host: string;
  image: string;
  version: string; // image tag
  state: 'running' | 'degraded' | 'failed' | 'stopped' | 'updating';
  meta: string; // Docker status, e.g. "Up 2 weeks"
}

export interface LAB_DATA {
  cluster: {
    name: string;
    location: string;
    domain: string;
    hostsOnline: number;
    hostsTotal: number;
    uptimeDays: number;
    uptimeHours: number;
    lastSync: string;
  };
  servers: Server[];
  gateway: Gateway;
  containers: ContainerSummary[];
  degraded?: string[];
  source?: 'real' | 'mock';
}

// Docker data
export interface Mount {
  type: 'bind' | 'volume';
  host?: string;
  name?: string;
  container: string;
  mode?: 'ro';
}

export interface Container {
  id: string;
  name: string;
  image: string;
  tag: string;
  state: 'running' | 'exited' | 'updating';
  health: 'healthy' | 'unhealthy' | 'degraded' | 'failed' | 'stopped' | 'pulling' | 'idle';
  uptime: string;
  ports: string[];
  mounts: Mount[];
  networks: string[];
  size: string;
  cpu: number;
  mem: number;
}

export interface Network {
  name: string;
  driver: string;
  subnet: string;
  gateway: string;
  scope: 'local' | 'swarm';
  attached: number;
}

export interface Volume {
  name: string;
  driver: string;
  size: string;
  mount: string;
  usedBy: string[];
}

export interface DockerHost {
  id: string;
  engine: string;
  compose: string;
  containers: Container[];
  networks: Network[];
  volumes: Volume[];
}

export interface DOCKER_DATA {
  hosts: DockerHost[];
  degraded?: string[];
  source?: 'real' | 'unavailable';
}

// Topology data: how traffic reaches the homelab and where it goes. Built by
// the server from the edge manifest (Ansible: Caddy, the Cloudflare tunnel,
// the tailnet) joined with live data (UDM, Metricbeat, Docker, ElastiFlow).

// The layers traffic crosses, outside in. Every node sits on one.
export type TopologyLayer = 'internet' | 'edge' | 'gateway' | 'interface' | 'host' | 'application' | 'container' | 'external';

export const TOPOLOGY_LAYERS: TopologyLayer[] = ['internet', 'edge', 'gateway', 'interface', 'host', 'application', 'container', 'external'];

export type TopologyStatus = 'ok' | 'warn' | 'err' | 'offline' | 'unknown';

export interface TopologyNode {
  id: string;
  label: string;
  kind: 'internet' | 'cloudflare' | 'tailscale' | 'gateway' | 'interface' | 'host' | 'container' | 'application' | 'destination';
  layer: TopologyLayer;
  status: TopologyStatus;
  host?: string; // the host it belongs to (interfaces, containers, applications)
  description?: string;
  metadata: Record<string, string>;
}

export interface TopologyEdge {
  id: string;
  source: string;
  target: string;
  // wan: internet ↔ gateway; tunnel: Cloudflare → its connector; tailnet:
  // Tailscale → a host; link: gateway → a host NIC; attach: interface → host;
  // runs: host → an application, or a container that belongs to none;
  // proxies: Caddy or the tunnel connector → an application; contains: an
  // application → its containers; traffic: a host → an external network
  kind: 'wan' | 'tunnel' | 'tailnet' | 'link' | 'attach' | 'runs' | 'proxies' | 'contains' | 'traffic';
  label?: string;
  mbps?: number; // current throughput, both directions
  bytes?: number; // volume over the last 24 h (traffic edges)
}

// An application is a service people use: one the edge manifest declares, or
// one reached at a hostname (a Caddy virtual host or a Cloudflare tunnel
// route). A hostname is optional: a LAN-only application has none. Each comes
// with the containers behind it (/api/applications).
export type ApplicationAccess = 'cloudflare' | 'tailscale' | 'lan';

export interface ApplicationContainer {
  name: string;
  host: string;
  state: ContainerSummary['state'];
}

export interface Application {
  id: string; // its hostname, or host/name for one without
  hostname: string | null; // e.g. dashboard.austinsand.com; null when reached at its address only
  name: string; // the hostname's first label (dashboard), else the service's name (infisical)
  access: ApplicationAccess; // Cloudflare tunnel, Caddy on the tailnet, or the LAN (through Caddy or directly)
  host: string | null; // the host running it, when the manifest says
  upstream: string | null; // where Caddy or the tunnel forwards, or its LAN address, e.g. 192.168.0.72:8080
  status: TopologyStatus; // the serving container's health, else its host's
  containers: ApplicationContainer[]; // the serving container first, then its Compose neighbours
}

export interface APPLICATIONS_DATA {
  applications: Application[];
  generatedAt: string;
  degraded?: string[];
  source?: 'real' | 'unavailable';
}

export interface TOPOLOGY_DATA {
  nodes: TopologyNode[];
  edges: TopologyEdge[];
  generatedAt: string;
  degraded?: string[];
  source?: 'real' | 'unavailable';
}

// Status data
export interface STATUS_DATA {
  cpu: number;
  ping: number;
  downMbps: number;
  upMbps: number;
  degraded?: string[];
  source?: 'real' | 'mock';
}

// Logs data — entries map onto the package LogStream/LogEntry shape on the client
export interface LogEntryDTO {
  id: string;
  timestamp: number; // epoch ms
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  op: string;
  target: string;
  message: string;
}

export interface LOGS_DATA {
  entries: LogEntryDTO[];
  source?: 'elasticsearch' | 'unavailable';
}

// Storage data — root filesystem capacity per host (from Metricbeat)
export interface StorageFilesystem {
  host: string;
  mount: string;
  usedPct: number;
  usedBytes: number;
  totalBytes: number;
  freeBytes: number;
}

export interface STORAGE_DATA {
  filesystems: StorageFilesystem[];
  degraded?: string[];
  source?: 'real' | 'unavailable';
}

// Network data
export type SubsystemId = 'wan' | 'wlan' | 'lan' | 'vpn' | 'www';

export interface SubsystemHealth {
  id: SubsystemId;
  status: 'ok' | 'warn' | 'error';
  latencyMs?: number;
  clientCount: number;
  deviceCount?: number;
  details: string;
}

export interface NetworkClient {
  hostname: string;
  ip: string;
  mac: string;
  isWired: boolean;
  signalDbm?: number;
  bytesTx: number;
  bytesRx: number;
  uptimeS: number;
  network?: string; // the UniFi network (VLAN) it is on, e.g. "Default"
  essid?: string; // the Wi-Fi network (SSID) a wireless client is on, e.g. "tatooine"
  apMac?: string; // the access point a wireless client is on
}

export interface IpsEvent {
  id: string;
  timestamp: string;
  severity: 'critical' | 'warning' | 'info';
  category: string;
  srcIp: string;
  dstIp: string;
  message: string;
}

export interface NetworkEvent {
  id: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete' | 'run';
  subject: string;
  category: string; // the UDM's alert category, e.g. CLIENT_DEVICES, VPN
}

export interface NETWORK_DATA {
  subsystems: SubsystemHealth[];
  clients: {
    total: number;
    wired: number;
    wireless: number;
    topTalkers: NetworkClient[];
    // Every connected client, busiest first
    list: NetworkClient[];
  };
  gateway: {
    cpuPct: number;
    memPct: number;
  };
  ipsEvents: IpsEvent[];
  events: NetworkEvent[];
  degraded?: string[];
  source?: 'real' | 'unavailable';
}
