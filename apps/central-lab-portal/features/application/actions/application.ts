'use server';

import { cacheLife, revalidateTag } from 'next/cache';
import { cache } from 'react';

import { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { ApplicationApiRequestParam, ApplicationTableResponse } from '../type';

export const getApplicationPortal = cache(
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
  const response = await fetchApi<ApplicationTableResponse>(url, {
    // ...ctx,
    method: 'GET',
    params: params as unknown as QueryParamsFilter,
    cacheTags: ['application-list'],
    logLabel: 'ApplicationList',
  });

  if (!response) {
    throw new Error('Failed to fetch Application list');
  }

  return response;
}

export const revalidateApplicationList = async () => {
  'use server';
  revalidateTag('application-list', { expire: 10 });
};
