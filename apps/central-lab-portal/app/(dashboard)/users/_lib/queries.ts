import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { getConfig } from '@/lib/config';
import { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import {
  USER_DETAIL_CACHE_TAG,
  USER_LIST_CACHE_TAG,
  USER_STATS_CACHE_TAG,
} from './config';
import {
  generateDummyUserDetail,
  generateDummyUserList,
  generateDummyUserStats,
} from './dummy-data';
import { UserDetailResponse, UserListParams, UserListResponse, UserStats } from './type';

/** Default empty response for error cases */
const EMPTY_USER_LIST_RESPONSE: UserListResponse = {
  message: '',
  data: [],
  pagination: {
    page: 1,
    pageSize: 20,
    total: 0,
    totalPages: 0,
  },
};

/**
 * Get user list with server-side caching
 * Request-level deduplication via React cache()
 */
export const getUserList = cache(async (reqParams?: Partial<UserListParams>) => {
  return getUserListCached(reqParams);
});

/**
 * Cached function with "use cache" directive
 * Fetches user list from API
 */
async function getUserListCached(params?: Partial<UserListParams>) {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    console.log('[DEV] Using dummy user data');
    return generateDummyUserList(params?.page || 1, params?.size || 20, {
      q: params?.q,
      role: params?.role,
      status: params?.status,
      department: params?.department,
    });
  }

  const url = apiCentralLab('/users', 'v1');

  try {
    const response = await fetchApi<UserListResponse>(url, {
      method: 'GET',
      params: params as unknown as QueryParamsFilter,
      cacheTags: [USER_LIST_CACHE_TAG],
      logLabel: 'UserList',
    });

    if (!response) {
      return EMPTY_USER_LIST_RESPONSE;
    }

    return response;
  } catch (error) {
    console.error('Failed to fetch user list:', error);
    return EMPTY_USER_LIST_RESPONSE;
  }
}

/**
 * Get user detail by ID
 */
export const getUserDetail = cache(async (userId: string) => {
  return getUserDetailCached(userId);
});

/**
 * Cached function for user detail
 */
async function getUserDetailCached(userId: string) {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    console.log('[DEV] Using dummy user detail data');
    return {
      message: 'Success',
      data: generateDummyUserDetail(userId),
    };
  }

  const url = apiCentralLab(`/users/${userId}`, 'v1');

  try {
    const response = await fetchApi<UserDetailResponse>(url, {
      method: 'GET',
      cacheTags: [USER_DETAIL_CACHE_TAG, `${USER_DETAIL_CACHE_TAG}-${userId}`],
      logLabel: 'UserDetail',
    });

    if (!response) {
      throw new Error('User not found');
    }

    return response;
  } catch (error) {
    console.error('Failed to fetch user detail:', error);
    throw error;
  }
}

/**
 * Get user statistics
 */
export const getUserStats = cache(async () => {
  return getUserStatsCached();
});

/**
 * Cached function for user statistics
 */
async function getUserStatsCached() {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    console.log('[DEV] Using dummy user stats data');
    return generateDummyUserStats();
  }

  const url = apiCentralLab('/users/stats', 'v1');

  try {
    const response = await fetchApi<{ message: string; data: UserStats }>(url, {
      method: 'GET',
      cacheTags: [USER_STATS_CACHE_TAG],
      logLabel: 'UserStats',
    });

    if (!response) {
      return null;
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch user stats:', error);
    return null;
  }
}
