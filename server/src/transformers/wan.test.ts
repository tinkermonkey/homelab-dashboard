import { describe, it, expect, beforeEach } from 'vitest';
import { clearWanHistory, recordWanSample, wanHistory, wanRates } from './wan.js';

describe('wanRates', () => {
  it('converts the UDM WAN byte rates to Mbps', () => {
    expect(wanRates([{ subsystem: 'wan', 'rx_bytes-r': 1_250_000, 'tx_bytes-r': 125_000 }]))
      .toEqual({ downMbps: 10, upMbps: 1 });
  });

  it('returns null without a WAN subsystem or rates', () => {
    expect(wanRates([{ subsystem: 'lan' }])).toBeNull();
    expect(wanRates([{ subsystem: 'wan' }])).toBeNull();
  });
});

describe('WAN history', () => {
  beforeEach(() => clearWanHistory());

  it('keeps samples at least 10 s apart', () => {
    recordWanSample({ downMbps: 1, upMbps: 1 }, 0);
    recordWanSample({ downMbps: 2, upMbps: 2 }, 5_000);
    recordWanSample({ downMbps: 3, upMbps: 3 }, 10_000);
    expect(wanHistory()).toEqual({ down: [1, 3], up: [1, 3] });
  });

  it('drops samples older than 30 minutes', () => {
    recordWanSample({ downMbps: 1, upMbps: 1 }, 0);
    recordWanSample({ downMbps: 2, upMbps: 2 }, 31 * 60 * 1000);
    expect(wanHistory().down).toEqual([2]);
  });
});
