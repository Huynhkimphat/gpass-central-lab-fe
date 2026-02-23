import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { QueryParamsFilter } from '@/types/common';
import { apiGreenPassportAdmin, apiCommunityAdmin, apiCoreAdmin } from '@/utils/api.config';
import { CookieContext, fetchApi, getCookieContext } from '@/utils/fetch-api';

import { ACCOUNT_LIST_CACHE_TAG } from './config';
import {
  AccountApiRequestParam,
  AccountIdentityData,
  AccountTableResponse,
  MediaData,
  ProvinceResponse,
} from './type';

/** Default empty response for error cases */
const EMPTY_RESPONSE: AccountTableResponse = {
  message: '',
  data: [],
  pagination: {
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  },
};

/**
 * Request-level deduplication via React cache()
 * Multiple identical requests in the same render cycle only fetch once
 * Uses fetchApi's HTTP cache headers for client-side caching
 */
export const getAccountList = cache(
  async (reqParams?: Partial<AccountApiRequestParam>) => {
    const ctx = await getCookieContext();
    return getAccountListCached(reqParams, ctx);
  }
);

/**
 * Data fetch with tag-based revalidation
 * Uses fetchApi which handles HTTP caching headers
 * Tag-based invalidation: Call revalidateAccountList() to refresh
 */
async function getAccountListCached(
  params?: Partial<AccountApiRequestParam>,
  ctx?: CookieContext
) {
  'use cache';
  cacheLife('minutes');
  const url = apiGreenPassportAdmin('/accounts/list', 'v1');

  try {
    const response = await fetchApi<{ data: AccountTableResponse }>(url, {
      method: 'GET',
      accessToken: ctx?.accessToken,
      params: params as unknown as QueryParamsFilter,
      cacheTags: [ACCOUNT_LIST_CACHE_TAG],
      logLabel: 'AccountList',
    });

    if (!response) {
      return EMPTY_RESPONSE;
    }


    return response.data;
  } catch (error) {
    // Return empty response for 404 or other errors
    console.error('Failed to fetch account list:', error);
    return EMPTY_RESPONSE;
  }
}

/**
 * Fetch account identity details by ID
 */
export const getAccountIdentity = cache(async (id: string) => {
  const ctx = await getCookieContext();
  const url = apiCommunityAdmin(`admin/users?external_id=${id}`, 'v1')

  try {
    const response = await fetchApi<{ data: any }>(url, {
      method: 'GET',
      accessToken: ctx?.accessToken,
      logLabel: 'AccountIdentity',
    });

    if (!response?.data) return null;

    const raw = response.data;

    const mapMedia = (media: any): MediaData => ({
      id: media?.id || '',
      sizeInBytes: media?.sizeInBytes || 0,
      name: media?.name || '',
      mimeType: media?.mimeType || '',
      host: media?.host || '',
      path: media?.path || '',
    });

    const data: AccountIdentityData = {
      id: raw.id,
      nickname: raw.nickname,
      thFullName: raw.thFullname,
      enFullName: raw.enFullname,
      title: raw.title,
      username: raw.username,
      phone: raw.phone,
      province: raw.province,
      dateOfBirth: raw.dateOfBirth,
      lastActiveAt: raw.lastActiveAt,
      createdAt: raw.createdAt,
      avatar: mapMedia(raw.avatar),
      coverImage: mapMedia(raw.coverImage),
      experience: raw.experience,
      status: raw.status,
      followingCount: raw.followingCount,
      followerCount: raw.followerCount,
      isFollowing: raw.isFollowing,
      isKol: raw.isKol,
    };

    return data;
  } catch (error) {
    console.error(`Failed to fetch account identity for ID ${id}:`, error);
    return null;
  }
});

export const getProvinceList = cache(async () => {
  const ctx = await getCookieContext();
  const url = apiCoreAdmin('locations/provinces', 'v1');

  try {
    const response = await fetchApi<ProvinceResponse>(url, {
      method: 'GET',
      accessToken: ctx?.accessToken,
      logLabel: 'ProvinceList',
    });

    if (!response?.data) return [];

    return response.data;
  } catch (error) {
    console.error('Failed to fetch province list:', error);
    return [];
  }
});