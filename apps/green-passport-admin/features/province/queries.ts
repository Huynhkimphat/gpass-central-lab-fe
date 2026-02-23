import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { QueryParamsFilter } from '@/types/common';
import { apiGreenPassportAdmin } from '@/utils/api.config';
import { CookieContext, fetchApi, getCookieContext } from '@/utils/fetch-api';

import { PROVINCE_LIST_CACHE_TAG } from './config';
import { ProvinceApiRequestParam, ProvinceListResponse } from './type';

/** Default empty response for error cases */
const EMPTY_RESPONSE: ProvinceListResponse = {
  message: '',
  data: [],
};

/**
 * Request-level deduplication via React cache()
 * Multiple identical requests in the same render cycle only fetch once
 * Uses fetchApi's HTTP cache headers for client-side caching
 */
export const getProvinceList = cache(
  async (reqParams?: Partial<ProvinceApiRequestParam>) => {
    const ctx = await getCookieContext();
    return getProvinceListCached(reqParams, ctx);
  }
);

/**
 * Data fetch with tag-based revalidation
 * Uses fetchApi which handles HTTP caching headers
 * Tag-based invalidation: Call revalidateProvinceList() to refresh
 */
async function getProvinceListCached(
  params?: Partial<ProvinceApiRequestParam>,
  ctx?: CookieContext
) {
  'use cache';
  cacheLife('minutes');
  const url = apiGreenPassportAdmin('/locations/provinces', 'v1');

  try {
    const response = await fetchApi<{ data: ProvinceListResponse }>(url, {
      method: 'GET',
      accessToken: ctx?.accessToken,
      params: params as unknown as QueryParamsFilter,
      cacheTags: [PROVINCE_LIST_CACHE_TAG],
      logLabel: 'ProvinceList',
    });

    if (!response) {
      console.error('getProvinceListCached >> No response');
      return EMPTY_RESPONSE;
    }

    return response.data;
  } catch (error) {
    // Return empty response for 404 or other errors
    console.error('getProvinceListCached >> Failed:', error);
    return EMPTY_RESPONSE;
  }
}
