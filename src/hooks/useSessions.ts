
import { useCallback, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';

import { getSessions } from '../services/sessionService';
import { useFilterStore } from '../store/filterStore';
import { filterSessions } from '../utils/filterSessions';

export const SESSIONS_QUERY_KEY = ['sessions'] as const;

export function useSessions() {
  // Zustand selectors
  const searchQuery = useFilterStore(
    (state) => state.searchQuery
  );

  const selectedCategory = useFilterStore(
    (state) => state.selectedCategory
  );

  // TanStack Query
  const {
    data: allSessions = [],
    isPending,
    isError,
    error,
    isRefetching,
    refetch,
  } = useQuery({
    queryKey: SESSIONS_QUERY_KEY,
    queryFn: getSessions,
  });

  // Search and category filtering
  const filteredSessions = useMemo(
    () =>
      filterSessions(
        allSessions,
        searchQuery,
        selectedCategory
      ),
    [allSessions, searchQuery, selectedCategory]
  );

  // Refresh sessions
  const refreshSessions = useCallback(async () => {
    await refetch();
  }, [refetch]);

  const fetchSessions = useCallback(async () => {
    await refetch();
  }, [refetch]);

  return {
    sessions: filteredSessions,
    allSessions,
    searchQuery,
    selectedCategory,

    loading: isPending,
    error: isError
      ? error instanceof Error
        ? error.message
        : 'Unable to load tutoring sessions.'
      : null,

    refreshing: isRefetching,
    refreshSessions,
    fetchSessions,
  };
}
