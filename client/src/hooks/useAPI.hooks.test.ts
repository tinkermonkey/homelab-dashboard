import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import * as useAPIModule from './useAPI.js';

// Create a wrapper component for React Query
function createQueryWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
    },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useAPI - React Query Hooks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  describe('useLogs hook', () => {
    it('returns entries and the elasticsearch source', async () => {
      const entries = [
        {
          id: 't:s:2026-11-30T23:27:31.095Z',
          timestamp: Date.parse('2026-11-30T23:27:31.095Z'),
          level: 'INFO',
          op: 'phone-home-homelab-data',
          target: 'phone-home-homelab-data',
          message: 'Processing request of type ListToolsRequest',
        },
      ];
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ entries, source: 'elasticsearch' }),
      });

      const { result } = renderHook(() => useAPIModule.useLogs(), {
        wrapper: createQueryWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data?.source).toBe('elasticsearch');
      expect(result.current.data?.entries).toEqual(entries);
    });
  });
});
