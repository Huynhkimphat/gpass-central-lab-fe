'use client';

import { useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';

import { useNavigation } from '@/hooks/use-navigation';

export interface PortalFilterParams {
  q: string | null;
  fromDate: string | null;
  toDate: string | null;
  type: string | null;
  status: string | null;
  page: number;
  size: number;
}

export interface UsePortalFilterParamsReturn {
  /** Current filter values from URL */
  params: PortalFilterParams;
  /** Navigation pending state */
  isPending: boolean;
  /** Raw searchParams for direct access */
  searchParams: URLSearchParams;
  /** Update a single filter param */
  updateParam: (key: string, value: string | null) => void;
  /** Update multiple filter params at once */
  updateParams: (params: Record<string, string | null>) => void;
  /** Clear all filters */
  clearAllFilters: () => void;
  /** Refresh current page */
  refresh: () => void;
  /** Count of active filters (excluding page, size, q) */
  activeFilterCount: number;
  /** Whether any filters are active (excluding page, size) */
  hasActiveFilters: boolean;
}

/**
 * Hook for managing portal filter URL query params
 * Provides a clean API for reading and updating filter state from URL
 */
export function usePortalFilterParams(): UsePortalFilterParamsReturn {
  const { isPending, navigate, refresh } = useNavigation();
  const searchParams = useSearchParams();

  // Parse current filter values from URL
  const params = useMemo<PortalFilterParams>(() => {
    const pageStr = searchParams.get('page');
    const sizeStr = searchParams.get('size');

    return {
      q: searchParams.get('q'),
      fromDate: searchParams.get('fromDate'),
      toDate: searchParams.get('toDate'),
      type: searchParams.get('type'),
      status: searchParams.get('status'),
      page: pageStr ? parseInt(pageStr, 10) : 1,
      size: sizeStr ? parseInt(sizeStr, 10) : 20,
    };
  }, [searchParams]);

  // Update a single param
  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const newParams = new URLSearchParams(searchParams.toString());

      if (value === null || value === '') {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }

      // Reset to first page when filters change (except page itself)
      if (key !== 'page') {
        newParams.set('page', '1');
      }

      navigate(`?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, navigate]
  );

  // Update multiple params at once
  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams.toString());
      let hasChanges = false;

      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === '') {
          newParams.delete(key);
        } else {
          newParams.set(key, value);
        }
        hasChanges = true;
      }

      if (hasChanges) {
        newParams.set('page', '1');
      }

      navigate(`?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, navigate]
  );

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    navigate('?', { scroll: false });
  }, [navigate]);

  // Count active filters (excluding search, page, size)
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (params.fromDate) count++;
    if (params.toDate) count++;
    if (params.type) count++;
    if (params.status) count++;
    return count;
  }, [params.fromDate, params.toDate, params.type, params.status]);

  // Check if any filters are active (excluding page and size)
  const hasActiveFilters = useMemo(() => {
    return Array.from(searchParams.keys()).some((key) => !['page', 'size'].includes(key));
  }, [searchParams]);

  return {
    params,
    isPending,
    searchParams,
    updateParam,
    updateParams,
    clearAllFilters,
    refresh,
    activeFilterCount,
    hasActiveFilters,
  };
}
