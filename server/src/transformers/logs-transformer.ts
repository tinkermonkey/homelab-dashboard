import type { LogEntryDTO } from '@homelab/shared';

// One record from homelab-data-mcp's `apm_query_logs` (OpenTelemetry logs in
// Elasticsearch), newest first. `timestamp` is an ISO 8601 string.
export interface ApmLogRecord {
  timestamp?: string | null;
  severity?: string | null;
  service?: string | null;
  body?: string | null;
  trace_id?: string | null;
  span_id?: string | null;
  event_name?: string | null;
}

// Map an OTEL severity string to the package LogStream level vocabulary.
export function normalizeLogLevel(severity?: string | null): LogEntryDTO['level'] {
  const s = (severity ?? '').toLowerCase();
  if (s.startsWith('err') || s === 'fatal' || s === 'critical') return 'ERROR';
  if (s.startsWith('warn')) return 'WARN';
  if (s.startsWith('debug') || s === 'trace') return 'DEBUG';
  return 'INFO';
}

// Parse an ISO 8601 timestamp to epoch ms; null when missing or unparsable.
export function parseLogTimestamp(timestamp?: string | null): number | null {
  if (!timestamp) return null;
  const ms = Date.parse(timestamp);
  return Number.isNaN(ms) ? null : ms;
}

// Accepts the MCP tool's `{ result: [...] }` envelope or a bare array.
export function transformLogRecords(
  raw: { result?: ApmLogRecord[] } | ApmLogRecord[] | null | undefined,
  now: () => number = Date.now,
): LogEntryDTO[] {
  const records = Array.isArray(raw) ? raw : (raw?.result ?? []);
  const seen = new Map<string, number>();

  return records.map((r) => {
    // Several lines of one span share trace and span ids, so the source
    // timestamp is part of the id; a counter separates exact duplicates. This
    // keeps an entry's id the same across polls as newer lines arrive.
    const base = [r.trace_id, r.span_id, r.timestamp, r.trace_id ? null : r.service]
      .filter(Boolean)
      .join(':') || 'log';
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);

    return {
      id: n === 0 ? base : `${base}#${n}`,
      timestamp: parseLogTimestamp(r.timestamp) ?? now(),
      level: normalizeLogLevel(r.severity),
      op: r.service || 'unknown',
      target: r.service || '',
      message: r.body ?? '',
    };
  });
}
