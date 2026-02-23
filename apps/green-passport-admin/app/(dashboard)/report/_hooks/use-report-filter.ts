
'use client';

import { useSearchParams } from 'next/navigation';
import { useNavigation } from '@/hooks/use-navigation';

export interface ReportFilters {
  search: string;
  start: string;
  end: string;
  type: string[];
  reason: string[];
  status: string;
  page: string;
  limit: string;
}

export function useReportFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<ReportFilters> = {
    search: searchParams.get('search') ?? undefined,
    start: searchParams.get('start') ?? undefined,
    end: searchParams.get('end') ?? undefined,
    type: searchParams.getAll('type').length > 0 ? searchParams.getAll('type') : undefined,
    reason: searchParams.getAll('reason').length > 0 ? searchParams.getAll('reason') : undefined,
    status: searchParams.get('status') ?? undefined,
    page: searchParams.get('page') ?? undefined,
    limit: searchParams.get('limit') ?? undefined,
  };

  const updateSearchParams = (
    updates: Record<string, string | string[] | null | undefined>,
    resetPage: boolean = true
  ) => {
    const params = new URLSearchParams(window.location.search);

    if (resetPage) {
      params.set('page', '1');
    }

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
        params.delete(key);
      } else if (Array.isArray(value)) {
        params.delete(key);
        value.forEach(v => params.append(key, v));
      } else {
        params.set(key, value);
      }
    });

    const newUrl = `?${params.toString()}`;
    navigate(newUrl, { scroll: false });
  };

  const handleClearFilters = () => {
    navigate('?', { scroll: false });
  };

  const hasActiveFilters = Boolean(
    filters.search || filters.start || filters.end || filters.type || filters.reason || filters.status
  );

  return {
    filters,
    isPending,
    searchParams,
    hasActiveFilters,
    actions: {
      updateSearchParams,
      handleClearFilters,
    },
  };
}
