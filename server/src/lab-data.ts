import type { LAB_DATA } from '@homelab/shared';
import { CLUSTER_CONFIG, SERVER_REGISTRY } from './cluster-config.js';

// The cluster payload before any source has filled it in: identity from
// config, one entry per registered host, and empty metrics. Every field here
// has a real source that transformMetrics fills; anything without one was
// removed rather than left at zero.
export function emptyLabData(): LAB_DATA {
  return {
    cluster: {
      name: CLUSTER_CONFIG.name,
      location: CLUSTER_CONFIG.location,
      domain: CLUSTER_CONFIG.domain,
      hostsOnline: 0,
      hostsTotal: SERVER_REGISTRY.length,
      uptimeDays: 0,
      uptimeHours: 0,
      lastSync: '',
    },
    servers: SERVER_REGISTRY.map(spec => ({
      id: spec.id,
      role: spec.role,
      mark: spec.mark,
      hostname: spec.hostname,
      ip: spec.ip,
      os: '',
      uptime: '',
      status: 'offline' as const,
      lastSeen: null,
      cpu: { v: 0, hist: [] },
      mem: { v: 0, hist: [], used: '', total: '', unit: 'GB' as const },
      disk: { v: 0, hist: [], used: '', total: '', unit: 'GB' as const },
      net: { v: 0, hist: [], down: '', up: '', unit: 'Mbps' as const },
      interfaces: [],
      load: '',
      containers: 0,
    })),
    gateway: {
      isp: '',
      publicIp: '',
      hostname: '',
      status: 'offline' as const,
      statusFor: '',
      asn: '',
      pingMs: 0,
      downMbps: 0,
      upMbps: 0,
      downHist: [],
      upHist: [],
      vpnPeers: 0,
      vpnPeersActive: 0,
    },
    containers: [],
  };
}
