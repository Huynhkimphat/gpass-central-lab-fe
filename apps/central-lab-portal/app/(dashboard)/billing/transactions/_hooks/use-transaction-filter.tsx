'use client';

import { useSearchParams } from 'next/navigation';

import { format } from 'date-fns';

import { useNavigation } from '@/hooks/use-navigation';

import type { TransactionFilters } from '../_lib/type';

export function useTransactionFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<TransactionFilters> = {
    q: searchParams.get('q') ?? undefined,
    status: searchParams.get('status') ?? undefined,
    fromDate: searchParams.get('fromDate') ?? undefined,
    toDate: searchParams.get('toDate') ?? undefined,
    paymentMethod: searchParams.get('paymentMethod') ?? undefined,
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

  const handleFiltersChange = (updatedFilters: Partial<TransactionFilters>) => {
    const updates: Record<string, string | null | undefined> = {
      page: '1',
    };

    // Search query
    if (updatedFilters.q !== undefined) {
      updates.q = updatedFilters.q || null;
    }

    // Status
    if (updatedFilters.status !== undefined) {
      updates.status = updatedFilters.status || null;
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

    // Payment method
    if (updatedFilters.paymentMethod !== undefined) {
      updates.paymentMethod = updatedFilters.paymentMethod || null;
    }

    updateSearchParams(updates);
  };

  const handleClearFilters = () => {
    navigate('?', { scroll: false });
  };

  // Count active filters (excluding q, page, size)
  let activeFilterCount = 0;
  if (filters.status) activeFilterCount++;
  if (filters.fromDate) activeFilterCount++;
  if (filters.toDate) activeFilterCount++;
  if (filters.paymentMethod) activeFilterCount++;

  // Check if any filters are active (excluding page and size)
  const hasActiveFilters = Boolean(
    filters.q ||
      filters.status ||
      filters.fromDate ||
      filters.toDate ||
      filters.paymentMethod
  );

  return {
    filters,
    isPending,
    searchParams,
    hasActiveFilters,
    activeFilterCount,
    actions: {
      updateSearchParams,
      handleFiltersChange,
      handleClearFilters,
    },
  };
}
