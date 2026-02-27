'use client';

import { useSearchParams } from 'next/navigation';

import { format } from 'date-fns';

import { useNavigation } from '@/hooks/use-navigation';

export interface ApplicationFilters {
  q: string;
  fromDate: string;
  toDate: string;
  type: string;
  status: string;
}

export function useApplicationFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<ApplicationFilters> = {
    q: searchParams.get('q') ?? undefined,
    fromDate: searchParams.get('fromDate') ?? undefined,
    toDate: searchParams.get('toDate') ?? undefined,
    type: searchParams.get('type') ?? undefined,
    status: searchParams.get('status') ?? undefined,
  };

  const updateSearchParams = (
    updates: Record<string, string | null | undefined>,
    resetPage: boolean = true
  ) => {
    const params = new URLSearchParams(searchParams.toString());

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

    navigate(`?${params.toString()}`, { scroll: false });
  };

  const handleFiltersChange = (updatedFilters: Partial<ApplicationFilters>) => {
    const updates: Record<string, string | null | undefined> = {
      page: '1',
    };

    // Search query
    if (updatedFilters.q !== undefined) {
      updates.q = updatedFilters.q || null;
    }

    // From date
    if (updatedFilters.fromDate !== undefined) {
      updates.fromDate = updatedFilters.fromDate
        ? format(new Date(updatedFilters.fromDate), 'yyyy-MM-dd')
        : null;
    }

    // To date
    if (updatedFilters.toDate !== undefined) {
      updates.toDate = updatedFilters.toDate
        ? format(new Date(updatedFilters.toDate), 'yyyy-MM-dd')
        : null;
    }

    // Type
    if (updatedFilters.type !== undefined) {
      updates.type = updatedFilters.type || null;
    }

    // Status
    if (updatedFilters.status !== undefined) {
      updates.status = updatedFilters.status || null;
    }

    updateSearchParams(updates);
  };

  const handleClearFilters = () => {
    navigate('?', { scroll: false });
  };

  // Count active filters (excluding q, page, size)
  let activeFilterCount = 0;
  if (filters.fromDate) activeFilterCount++;
  if (filters.toDate) activeFilterCount++;
  if (filters.type) activeFilterCount++;
  if (filters.status) activeFilterCount++;

  // Check if any filters are active (excluding page and size)
  const hasActiveFilters = Boolean(
    filters.q || filters.fromDate || filters.toDate || filters.type || filters.status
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
