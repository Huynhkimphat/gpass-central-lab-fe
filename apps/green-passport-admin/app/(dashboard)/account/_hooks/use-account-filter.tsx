'use client';

import { useSearchParams } from 'next/navigation';
import dayjs from 'dayjs';

import { useNavigation } from '@/hooks/use-navigation';

export interface AccountFilters {
  keyword: string;
  createFrom: string;
  createTo: string;
  page: string;
  limit: string;
}

export function useAccountFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<AccountFilters> = {
    keyword: searchParams.get('keyword') ?? undefined,
    createFrom: searchParams.get('createFrom') ?? undefined,
    createTo: searchParams.get('createTo') ?? undefined,
    page: searchParams.get('page') ?? undefined,
    limit: searchParams.get('limit') ?? undefined,
  };

  const updateSearchParams = (
    updates: Record<string, string | null | undefined>,
    resetPage: boolean = true
  ) => {
    const params = new URLSearchParams(window.location.search);

    // Reset page to 1 if requested (default behavior for filter changes)
    if (resetPage) {
      params.set('page', '1');
    }

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    const newUrl = `?${params.toString()}`;
    console.log('[useAccountFilter] Navigating to:', newUrl);
    navigate(newUrl, { scroll: false });
  };

  const handleFiltersChange = (updatedFilters: Partial<AccountFilters>) => {
    const updates: Record<string, string | null | undefined> = {
      page: '1',
    };

    // Keyword
    if (updatedFilters.keyword !== undefined) {
      updates.keyword = updatedFilters.keyword || null;
    }

    // Created at begin
    if (updatedFilters.createFrom !== undefined) {
      updates.createFrom = updatedFilters.createFrom
        ? String(dayjs(updatedFilters.createFrom).startOf('day').unix())
        : null;
    }

    // Created at end
    if (updatedFilters.createTo !== undefined) {
      updates.createTo = updatedFilters.createTo
        ? String(dayjs(updatedFilters.createTo).endOf('day').unix())
        : null;
    }

    updateSearchParams(updates);
  };

  const handleClearFilters = () => {
    navigate('?', { scroll: false });
  };

  // Count active filters (excluding keyword, page, limit)
  let activeFilterCount = 0;
  if (filters.createFrom) activeFilterCount++;
  if (filters.createTo) activeFilterCount++;

  // Check if any filters are active (excluding page and limit)
  const hasActiveFilters = Boolean(
    filters.keyword || filters.createFrom || filters.createTo
  );

  return {
    filters,
    isPending,
    searchParams,
    hasActiveFilters,
    activeFilterCount,
    actions: {
      handleFiltersChange,
      handleClearFilters,
      updateSearchParams,
    },
  };
}
