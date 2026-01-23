'use server';

import { cacheLife, revalidateTag } from 'next/cache';
import { cache } from 'react';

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

export const getApplicationList = cache(
  async (reqParams?: Partial<ApplicationApiRequestParam>) => {
    // const ctx = await getCookieContext();
    return getApplicationListCached(reqParams);
  }
);

async function getApplicationListCached(
  // ctx: CookieContext,
  params?: Partial<ApplicationApiRequestParam>
) {
  'use cache';
  cacheLife('seconds');

  const url = apiCentralLab('/applications', 'v1');

  try {
    const response = await fetchApi<ApplicationTableResponse>(url, {
      // ...ctx,
      method: 'GET',
      params: params as unknown as QueryParamsFilter,
      cacheTags: ['application-list'],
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

export const revalidateApplicationList = async () => {
  'use server';
  revalidateTag('application-list', { expire: 10 });
};
