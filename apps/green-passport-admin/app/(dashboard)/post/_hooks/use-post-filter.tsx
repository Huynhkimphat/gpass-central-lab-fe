'use client';

import { useSearchParams } from 'next/navigation';

import { useNavigation } from '@/hooks/use-navigation';

export interface PostFilters {
  postId: string;
  createdBy: string;
  status: string;
  createFrom: string;
  createTo: string;
  page: string;
  limit: string;
}

export function usePostFilter() {
  const searchParams = useSearchParams();
  const { isPending, navigate } = useNavigation();

  const filters: Partial<PostFilters> = {
    postId: searchParams.get('postId') ?? undefined,
    createdBy: searchParams.get('createdBy') ?? undefined,
    status: searchParams.get('status') ?? undefined,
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

    if (resetPage) {
      params.set('page', '1');
    }

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === 'all' || value === '') {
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
    filters.postId ||
    filters.createdBy ||
    filters.status ||
    filters.createFrom ||
    filters.createTo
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
