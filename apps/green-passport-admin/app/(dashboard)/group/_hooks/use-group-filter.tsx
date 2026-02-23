'use client';

import { useSearchParams } from 'next/navigation';
import { useNavigation } from '@/hooks/use-navigation';

export interface GroupFilters {
  keyword: string;
  status: string;
  privacy: string;
  page: string;
  limit: string;
}

export function useGroupFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<GroupFilters> = {
    keyword: searchParams.get('keyword') ?? undefined,
    status: searchParams.get('status') ?? undefined,
    privacy: searchParams.get('privacy') ?? undefined,
    page: searchParams.get('page') ?? undefined,
    limit: searchParams.get('limit') ?? undefined,
  };

  const updateSearchParams = (
    updates: Record<string, string | null | undefined>,
    resetPage: boolean = true
  ) => {
    const params = new URLSearchParams(window.location.search);

    if (resetPage) {
      params.set('page', '1');
    }

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === 'all') {
        params.delete(key);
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
    filters.keyword || filters.status || filters.privacy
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
