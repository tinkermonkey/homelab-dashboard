// The WAN link as the UDM Pro reports it (udm_get_network_health). The UDM is
// the only place that sees all of the homelab's internet traffic: ntopng runs
// on t5610 and only sees that host's own NIC.

export interface UdmWanSubsystem {
  subsystem: string;
  status?: string;
  wan_ip?: string;
  isp_name?: string;
  asn?: number;
  gw_name?: string;
  'rx_bytes-r'?: number; // bytes/s received from the internet
  'tx_bytes-r'?: number; // bytes/s sent to the internet
  uptime_stats?: { WAN?: { latency_average?: number } };
  'gw_system-stats'?: { cpu?: string; mem?: string; uptime?: string };
  // www subsystem: the UDM's own last speedtest
  latency?: number;
  xput_down?: number;
  xput_up?: number;
  speedtest_lastrun?: number; // epoch seconds
}

export interface WanRates {
  downMbps: number;
  upMbps: number;
}

export function wanRates(subsystems: UdmWanSubsystem[]): WanRates | null {
  const wan = subsystems.find((s) => s.subsystem === 'wan');
  if (!wan || (wan['rx_bytes-r'] == null && wan['tx_bytes-r'] == null)) return null;
  const mbps = (bytesPerSec?: number) => Math.round(((bytesPerSec ?? 0) * 8) / 1e6 * 100) / 100;
  return { downMbps: mbps(wan['rx_bytes-r']), upMbps: mbps(wan['tx_bytes-r']) };
}

// Recent WAN samples, kept in memory because the UDM API has no history. They
// start empty when the server starts and cover the last WAN_HISTORY_MS.
const WAN_HISTORY_MS = 30 * 60 * 1000;
const MIN_SAMPLE_GAP_MS = 10 * 1000;
const samples: Array<{ at: number } & WanRates> = [];

export function recordWanSample(rates: WanRates, at = Date.now()): void {
  const last = samples[samples.length - 1];
  if (last && at - last.at < MIN_SAMPLE_GAP_MS) return;
  samples.push({ at, ...rates });
  while (samples.length > 0 && at - samples[0].at > WAN_HISTORY_MS) samples.shift();
}

export function wanHistory(): { down: number[]; up: number[] } {
  return { down: samples.map((s) => s.downMbps), up: samples.map((s) => s.upMbps) };
}

export function clearWanHistory(): void {
  samples.length = 0;
}
