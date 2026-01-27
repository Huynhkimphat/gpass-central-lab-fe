'use client';

import { useSearchParams } from 'next/navigation';

import { useNavigation } from '@/hooks/use-navigation';

import type { CustomerFilters } from '../_lib/type';

export function useCustomerFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<CustomerFilters> = {
    q: searchParams.get('q') ?? undefined,
    status: searchParams.get('status') ?? undefined,
    type: searchParams.get('type') ?? undefined,
    province: searchParams.get('province') ?? undefined,
    certifications: searchParams.get('certifications') ?? undefined,
    assignedScientist: searchParams.get('assignedScientist') ?? undefined,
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

  const handleFiltersChange = (updatedFilters: Partial<CustomerFilters>) => {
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

    // Type
    if (updatedFilters.type !== undefined) {
      updates.type = updatedFilters.type || null;
    }

    // Province
    if (updatedFilters.province !== undefined) {
      updates.province = updatedFilters.province || null;
    }

    // Certifications
    if (updatedFilters.certifications !== undefined) {
      updates.certifications = updatedFilters.certifications || null;
    }

    // Assigned Scientist
    if (updatedFilters.assignedScientist !== undefined) {
      updates.assignedScientist = updatedFilters.assignedScientist || null;
    }

    updateSearchParams(updates);
  };

  const handleClearFilters = () => {
    navigate('?', { scroll: false });
  };

  // Count active filters (excluding q, page, size)
  let activeFilterCount = 0;
  if (filters.status) activeFilterCount++;
  if (filters.type) activeFilterCount++;
  if (filters.province) activeFilterCount++;
  if (filters.certifications) activeFilterCount++;
  if (filters.assignedScientist) activeFilterCount++;

  // Check if any filters are active (excluding page and size)
  const hasActiveFilters = Boolean(
    filters.q ||
      filters.status ||
      filters.type ||
      filters.province ||
      filters.certifications ||
      filters.assignedScientist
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
