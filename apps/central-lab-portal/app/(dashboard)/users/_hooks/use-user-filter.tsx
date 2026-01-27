'use client';

import { useSearchParams } from 'next/navigation';

import { useNavigation } from '@/hooks/use-navigation';

export interface UserFilters {
  q: string;
  role: string;
  status: string;
  department: string;
}

export function useUserFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<UserFilters> = {
    q: searchParams.get('q') ?? undefined,
    role: searchParams.get('role') ?? undefined,
    status: searchParams.get('status') ?? undefined,
    department: searchParams.get('department') ?? undefined,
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

  const handleFiltersChange = (updatedFilters: Partial<UserFilters>) => {
    const updates: Record<string, string | null | undefined> = {
      page: '1',
    };

    // Search query
    if (updatedFilters.q !== undefined) {
      updates.q = updatedFilters.q || null;
    }

    // Role
    if (updatedFilters.role !== undefined) {
      updates.role = updatedFilters.role || null;
    }

    // Status
    if (updatedFilters.status !== undefined) {
      updates.status = updatedFilters.status || null;
    }

    // Department
    if (updatedFilters.department !== undefined) {
      updates.department = updatedFilters.department || null;
    }

    updateSearchParams(updates);
  };

  const handleClearFilters = () => {
    navigate('?', { scroll: false });
  };

  // Count active filters (excluding q, page, size)
  let activeFilterCount = 0;
  if (filters.role) activeFilterCount++;
  if (filters.status) activeFilterCount++;
  if (filters.department) activeFilterCount++;

  // Check if any filters are active (excluding page and size)
  const hasActiveFilters = Boolean(
    filters.q || filters.role || filters.status || filters.department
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
