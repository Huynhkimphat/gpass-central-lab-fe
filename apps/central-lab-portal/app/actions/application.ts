'use server';

import { revalidateTag } from 'next/cache';
import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import {
  ApplicationApiRequestParam,
  ApplicationTableResponse,
} from '../(dashboard)/application/_lib/type';

/** Default empty response for error cases */
const EMPTY_RESPONSE: ApplicationTableResponse = {
  message: '',
  data: [],
  pagination: {
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  },
};

/** Cache tag for application list data */
const APPLICATION_LIST_CACHE_TAG = 'application-list';

/**
 * Request-level deduplication via React cache()
 * Multiple identical requests in the same render cycle only fetch once
 * Uses fetchApi's HTTP cache headers for client-side caching
 */
export const getApplicationList = cache(
  async (reqParams?: Partial<ApplicationApiRequestParam>) => {
    return getApplicationListCached(reqParams);
  }
);

/**
 * Data fetch with tag-based revalidation
 * Uses fetchApi which handles HTTP caching headers
 * Tag-based invalidation: Call revalidateApplicationList() to refresh
 */
async function getApplicationListCached(params?: Partial<ApplicationApiRequestParam>) {
  'use cache';
  cacheLife('minutes');
  const url = apiCentralLab('/applications', 'v1');

  try {
    const response = await fetchApi<ApplicationTableResponse>(url, {
      method: 'GET',
      params: params as unknown as QueryParamsFilter,
      cacheTags: [APPLICATION_LIST_CACHE_TAG],
      logLabel: 'ApplicationList',
    });

    if (!response) {
      return EMPTY_RESPONSE;
    }

    return response;
  } catch (error) {
    // Return empty response for 404 or other errors
    console.error('Failed to fetch application list:', error);
    return EMPTY_RESPONSE;
  }
}

/**
 * Revalidate application list cache
 * Triggers a fresh fetch and updates all cached pages using this data
 * expire: 10 seconds until stale data is revalidated
 */
export const revalidateApplicationList = async () => {
  'use server';
  revalidateTag(APPLICATION_LIST_CACHE_TAG, { expire: 10 });
};
