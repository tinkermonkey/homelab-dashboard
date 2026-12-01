import { describe, it, expect } from 'vitest';
import { parsePortMapping } from './ports';

describe('parsePortMapping', () => {
  it('reads published ports with and without a bind address', () => {
    expect(parsePortMapping('8080->80/tcp')).toEqual({ pub: '8080', target: '80', proto: 'tcp' });
    expect(parsePortMapping('192.168.0.246:2375->2375/tcp')).toEqual({ pub: '2375', target: '2375', proto: 'tcp' });
    expect(parsePortMapping('0.0.0.0:3100->3100/tcp')).toEqual({ pub: '3100', target: '3100', proto: 'tcp' });
    expect(parsePortMapping('[::]:53->53/udp')).toEqual({ pub: '53', target: '53', proto: 'udp' });
  });

  it('skips ports that are exposed but not published', () => {
    expect(parsePortMapping('8082/tcp')).toBeNull();
  });
});
