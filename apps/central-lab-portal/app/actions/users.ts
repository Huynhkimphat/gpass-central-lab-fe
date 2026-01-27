'use server';

import { revalidateTag } from 'next/cache';
import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { getConfig } from '@/lib/config';
import { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import {
  InviteUserPayload,
  InviteUserResponse,
  UserDetailResponse,
  UserListParams,
  UserListResponse,
  UserStats,
} from '../(dashboard)/users/_lib/type';
import {
  generateDummyUserDetail,
  generateDummyUserList,
  generateDummyUserStats,
} from '../(dashboard)/users/_lib/dummy-data';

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

/** Cache tags */
const USER_LIST_CACHE_TAG = 'user-list';
const USER_DETAIL_CACHE_TAG = 'user-detail';
const USER_STATS_CACHE_TAG = 'user-stats';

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

  const config = getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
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

  const config = getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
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

  const config = getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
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

/**
 * Invite a new user
 * Server action for form submission
 */
export async function inviteUser(
  prevState: any,
  formData: FormData
): Promise<{ success: boolean; message: string; error?: string }> {
  try {
    const payload: InviteUserPayload = {
      email: formData.get('email') as string,
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      role: formData.get('role') as string,
      department: formData.get('department') as string,
      labBranch: formData.get('labBranch') as string,
      phoneNumber: formData.get('phoneNumber') as string,
      permissions: formData.get('permissions')
        ? JSON.parse(formData.get('permissions') as string)
        : [],
    };

    const url = apiCentralLab('/users/invite', 'v1');

    const response = await fetchApi<InviteUserResponse>(url, {
      method: 'POST',
      body: JSON.stringify(payload),
      logLabel: 'InviteUser',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to invite user',
      };
    }

    // Revalidate user list cache
    await revalidateUserList();

    return {
      success: true,
      message: response.message || 'User invited successfully',
    };
  } catch (error: any) {
    console.error('Failed to invite user:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to invite user',
    };
  }
}

/**
 * Update user status
 */
export async function updateUserStatus(
  userId: string,
  status: string
): Promise<{ success: boolean; message: string; error?: string }> {
  'use server';

  try {
    const url = apiCentralLab(`/users/${userId}/status`, 'v1');

    const response = await fetchApi(url, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
      logLabel: 'UpdateUserStatus',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to update user status',
      };
    }

    // Revalidate caches
    await revalidateUserList();
    revalidateTag(`${USER_DETAIL_CACHE_TAG}-${userId}`, { expire: 0 });

    return {
      success: true,
      message: 'User status updated successfully',
    };
  } catch (error: any) {
    console.error('Failed to update user status:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to update user status',
    };
  }
}

/**
 * Revalidate user list cache
 */
export async function revalidateUserList() {
  'use server';
  revalidateTag(USER_LIST_CACHE_TAG, { expire: 10 });
  revalidateTag(USER_STATS_CACHE_TAG, { expire: 10 });
}

/**
 * Revalidate user detail cache
 */
export async function revalidateUserDetail(userId: string) {
  'use server';
  revalidateTag(`${USER_DETAIL_CACHE_TAG}-${userId}`, { expire: 0 });
}
