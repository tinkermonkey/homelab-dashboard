import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { IpsEvent, NetworkClient, NetworkEvent } from '@homelab/shared';
import { SecurityPanel } from './SecurityPanel';
import { otherEvents } from './events';

const client = (hostname: string, ip: string): NetworkClient => ({
  hostname, ip, mac: `mac-${hostname}`, isWired: true, bytesTx: 0, bytesRx: 0, uptimeS: 0,
});

const ips = (srcIp: string, dstIp: string, message: string): IpsEvent => ({
  id: message, timestamp: new Date().toISOString(), severity: 'warning', category: 'THREAT_DETECTED', srcIp, dstIp, message,
});

const event = (subject: string, category: string): NetworkEvent => ({
  id: subject, timestamp: new Date().toISOString(), type: 'update', subject, category,
});

function data(ipsEvents: IpsEvent[], events: NetworkEvent[] = []) {
  const list = [client('t5610', '192.168.4.74'), client('no-ip', '')];
  return {
    clients: { total: list.length, wired: 2, wireless: 0, topTalkers: list, list },
    ipsEvents,
    gateway: { cpuPct: 0, memPct: 0 },
    subsystems: [],
    events,
  };
}

describe('SecurityPanel', () => {
  it('names each end of a detection when it is a known client', () => {
    render(<SecurityPanel data={data([
      ips('45.155.205.233', '192.168.4.74', 'inbound scan'),
      ips('192.168.4.74', '198.51.100.7', 'call to a bad host'),
    ])} />);
    // Inbound: the target is the client; outbound: the source is
    expect(screen.getAllByText('t5610')).toHaveLength(2);
    expect(screen.getByText('198.51.100.7')).toBeTruthy();
  });

  it('does not name a client with no IP as the target of a detection with no destination', () => {
    render(<SecurityPanel data={data([ips('45.155.205.233', '', 'no destination')])} />);
    expect(screen.queryByText('no-ip')).toBeNull();
    expect(screen.getByText('—')).toBeTruthy();
  });
});

describe('otherEvents', () => {
  it('leaves out the SECURITY alerts, which are the IPS detections', () => {
    expect(otherEvents([event('a', 'SECURITY'), event('b', 'CLIENT_DEVICES')]).map(e => e.subject)).toEqual(['b']);
  });
});
