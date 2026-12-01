import { describe, it, expect } from 'vitest';
import { normalizeLogLevel, parseLogTimestamp, transformLogRecords } from './logs-transformer.js';

describe('normalizeLogLevel', () => {
  it.each([
    ['ERROR', 'ERROR'],
    ['error', 'ERROR'],
    ['FATAL', 'ERROR'],
    ['CRITICAL', 'ERROR'],
    ['WARN', 'WARN'],
    ['warning', 'WARN'],
    ['DEBUG', 'DEBUG'],
    ['TRACE', 'DEBUG'],
    ['INFO', 'INFO'],
    ['', 'INFO'],
  ] as const)('maps %s to %s', (input, expected) => {
    expect(normalizeLogLevel(input)).toBe(expected);
  });

  it('treats null and undefined severity as INFO', () => {
    expect(normalizeLogLevel(null)).toBe('INFO');
    expect(normalizeLogLevel(undefined)).toBe('INFO');
  });
});

describe('parseLogTimestamp', () => {
  it('parses ISO 8601 strings to epoch ms', () => {
    expect(parseLogTimestamp('2026-11-30T23:27:31.095Z')).toBe(Date.UTC(2026, 10, 30, 23, 27, 31, 95));
  });

  it('returns null for missing or unparsable values', () => {
    expect(parseLogTimestamp(undefined)).toBeNull();
    expect(parseLogTimestamp(null)).toBeNull();
    expect(parseLogTimestamp('')).toBeNull();
    expect(parseLogTimestamp('not a date')).toBeNull();
  });
});

describe('transformLogRecords', () => {
  const now = () => 1_000;

  it('maps apm_query_logs records to log entries', () => {
    const entries = transformLogRecords({
      result: [
        {
          timestamp: '2026-11-30T23:27:31.095Z',
          severity: 'WARN',
          service: 'phone-home-homelab-data',
          body: 'slow upstream',
          trace_id: 't1',
          span_id: 's1',
          event_name: null,
        },
      ],
    }, now);

    expect(entries).toEqual([
      {
        id: 't1:s1:2026-11-30T23:27:31.095Z',
        timestamp: Date.parse('2026-11-30T23:27:31.095Z'),
        level: 'WARN',
        op: 'phone-home-homelab-data',
        target: 'phone-home-homelab-data',
        message: 'slow upstream',
      },
    ]);
  });

  it('accepts a bare array', () => {
    expect(transformLogRecords([{ timestamp: '2026-11-30T23:27:31.095Z', body: 'x' }], now)).toHaveLength(1);
  });

  it('returns no entries for an empty or missing result', () => {
    expect(transformLogRecords({ result: [] }, now)).toEqual([]);
    expect(transformLogRecords({}, now)).toEqual([]);
    expect(transformLogRecords(null, now)).toEqual([]);
  });

  it('falls back to now() only when the timestamp is missing or unparsable', () => {
    const entries = transformLogRecords({
      result: [
        { timestamp: '2026-11-30T23:27:31.095Z', body: 'a' },
        { timestamp: null, body: 'b' },
        { timestamp: 'garbage', body: 'c' },
      ],
    }, now);
    expect(entries.map((e) => e.timestamp)).toEqual([Date.parse('2026-11-30T23:27:31.095Z'), 1_000, 1_000]);
  });

  it('uses a non-SigNoz fallback for op when service is missing, and passes null severity as INFO', () => {
    const [entry] = transformLogRecords({ result: [{ severity: null, service: null, body: null }] }, now);
    expect(entry.op).toBe('unknown');
    expect(entry.target).toBe('');
    expect(entry.level).toBe('INFO');
    expect(entry.message).toBe('');
  });

  it('gives distinct ids to lines that share a trace and span', () => {
    const entries = transformLogRecords({
      result: [
        { timestamp: '2026-12-01T12:24:56.126Z', service: 'maps', trace_id: 't', span_id: 's', body: 'ListTools' },
        { timestamp: '2026-12-01T12:24:56.116Z', service: 'maps', trace_id: 't', span_id: 's', body: 'ListPrompts' },
        { timestamp: '2026-12-01T12:24:56.116Z', service: 'maps', trace_id: 't', span_id: 's', body: 'dup' },
      ],
    }, now);
    const ids = entries.map((e) => e.id);
    expect(new Set(ids).size).toBe(3);
    expect(ids).toEqual([
      't:s:2026-12-01T12:24:56.126Z',
      't:s:2026-12-01T12:24:56.116Z',
      't:s:2026-12-01T12:24:56.116Z#1',
    ]);
  });

  it('keeps an entry id stable when newer lines arrive ahead of it', () => {
    const older = { timestamp: '2026-12-01T12:00:00.000Z', service: 'svc', trace_id: 't', span_id: 's', body: 'old' };
    const newer = { timestamp: '2026-12-01T12:00:05.000Z', service: 'svc', trace_id: 't', span_id: 's', body: 'new' };
    const first = transformLogRecords([older], now);
    const second = transformLogRecords([newer, older], now);
    expect(second[1].id).toBe(first[0].id);
  });

  it('builds ids from timestamp and service when there is no trace', () => {
    const entries = transformLogRecords([
      { timestamp: '2026-12-01T12:00:00.000Z', service: 'claude-code-desktop', body: 'a' },
      { timestamp: '2026-12-01T12:00:00.000Z', service: 'claude-code-desktop', body: 'b' },
      { body: 'c' },
    ], now);
    expect(entries.map((e) => e.id)).toEqual([
      '2026-12-01T12:00:00.000Z:claude-code-desktop',
      '2026-12-01T12:00:00.000Z:claude-code-desktop#1',
      'log',
    ]);
  });
});
