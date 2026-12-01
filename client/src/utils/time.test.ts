import { describe, it, expect } from 'vitest';
import { timeAgo } from './time';

describe('timeAgo', () => {
  const now = Date.parse('2026-12-01T12:00:00Z');
  it('formats recent and older times', () => {
    expect(timeAgo('2026-12-01T11:59:50Z', now)).toBe('just now');
    expect(timeAgo('2026-12-01T11:55:00Z', now)).toBe('5 min ago');
    expect(timeAgo('2026-12-01T09:00:00Z', now)).toBe('3 h ago');
    expect(timeAgo('2026-11-29T12:00:00Z', now)).toBe('2 d ago');
  });
  it('returns a dash for missing or invalid times', () => {
    expect(timeAgo(null, now)).toBe('—');
    expect(timeAgo('nope', now)).toBe('—');
  });
});
