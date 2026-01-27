'use server';

import { cache } from 'react';
import { revalidateTag } from 'next/cache';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { getConfig } from '@/lib/config';
import type { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import type {
  CustomerApplication,
  CustomerDetailResponse,
  CustomerListParams,
  CustomerListResponse,
  CustomerStatsResponse,
} from '../(dashboard)/customers/_lib/type';
import { EMPTY_CUSTOMER_LIST_RESPONSE } from '../(dashboard)/customers/_lib/type';
import {
  generateDummyCustomer,
  generateDummyCustomerApplications,
  generateDummyCustomerList,
  generateDummyCustomerStats,
} from '../(dashboard)/customers/_lib/dummy-data';

/** Cache tags */
const CUSTOMER_LIST_CACHE_TAG = 'customer-list';
const CUSTOMER_DETAIL_CACHE_TAG = 'customer-detail';
const CUSTOMER_STATS_CACHE_TAG = 'customer-stats';
const CUSTOMER_APPLICATIONS_CACHE_TAG = 'customer-applications';

/**
 * Get customer list with server-side caching
 * Request-level deduplication via React cache()
 */
export const getCustomerList = cache(async (reqParams?: Partial<CustomerListParams>) => {
  return getCustomerListCached(reqParams);
});

/**
 * Cached function with "use cache" directive
 * Fetches customer list from API
 */
async function getCustomerListCached(params?: Partial<CustomerListParams>) {
  'use cache';
  cacheLife('minutes');

  const config = getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log('[DEV] Using dummy customer data');
    return generateDummyCustomerList(params?.page || 1, params?.size || 20, {
      q: params?.q,
      status: params?.status,
      type: params?.type,
      province: params?.province,
      certifications: params?.certifications,
      sortBy: params?.sortBy,
      sortOrder: params?.sortOrder,
    });
  }

  const url = apiCentralLab('/customers', 'v1');

  try {
    const response = await fetchApi<CustomerListResponse>(url, {
      method: 'GET',
      params: params as unknown as QueryParamsFilter,
      cacheTags: [CUSTOMER_LIST_CACHE_TAG],
      logLabel: 'CustomerList',
    });

    if (!response) {
      return EMPTY_CUSTOMER_LIST_RESPONSE;
    }

    return response;
  } catch (error) {
    console.error('Failed to fetch customer list:', error);
    return EMPTY_CUSTOMER_LIST_RESPONSE;
  }
}

/**
 * Get customer detail by ID
 */
export const getCustomerDetail = cache(async (customerId: string) => {
  return getCustomerDetailCached(customerId);
});

/**
 * Cached function for customer detail
 */
async function getCustomerDetailCached(customerId: string) {
  'use cache';
  cacheLife('minutes');

  const config = getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log('[DEV] Using dummy customer detail data');
    // Extract numeric ID from customerId if it's like "customer-1"
    const numericId = customerId.startsWith('customer-')
      ? parseInt(customerId.replace('customer-', ''), 10) - 1
      : 0;

    return {
      message: 'Success',
      data: generateDummyCustomer(numericId),
    };
  }

  const url = apiCentralLab(`/customers/${customerId}`, 'v1');

  try {
    const response = await fetchApi<CustomerDetailResponse>(url, {
      method: 'GET',
      cacheTags: [CUSTOMER_DETAIL_CACHE_TAG, `${CUSTOMER_DETAIL_CACHE_TAG}-${customerId}`],
      logLabel: 'CustomerDetail',
    });

    if (!response) {
      throw new Error('Customer not found');
    }

    return response;
  } catch (error) {
    console.error('Failed to fetch customer detail:', error);
    throw error;
  }
}

/**
 * Get customer statistics
 */
export const getCustomerStats = cache(async () => {
  return getCustomerStatsCached();
});

/**
 * Cached function for customer statistics
 */
async function getCustomerStatsCached() {
  'use cache';
  cacheLife('minutes');

  const config = getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log('[DEV] Using dummy customer stats data');
    const dummyStats = generateDummyCustomerStats();
    return dummyStats.data;
  }

  const url = apiCentralLab('/customers/stats', 'v1');

  try {
    const response = await fetchApi<CustomerStatsResponse>(url, {
      method: 'GET',
      cacheTags: [CUSTOMER_STATS_CACHE_TAG],
      logLabel: 'CustomerStats',
    });

    if (!response) {
      return null;
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch customer stats:', error);
    return null;
  }
}

/**
 * Get customer applications (linked lab tests)
 */
export const getCustomerApplications = cache(async (customerId: string) => {
  return getCustomerApplicationsCached(customerId);
});

/**
 * Cached function for customer applications
 */
async function getCustomerApplicationsCached(customerId: string) {
  'use cache';
  cacheLife('minutes');

  const config = getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log('[DEV] Using dummy customer applications data');
    return generateDummyCustomerApplications(customerId);
  }

  const url = apiCentralLab(`/customers/${customerId}/applications`, 'v1');

  try {
    const response = await fetchApi<{ message: string; data: CustomerApplication[] }>(url, {
      method: 'GET',
      cacheTags: [
        CUSTOMER_APPLICATIONS_CACHE_TAG,
        `${CUSTOMER_APPLICATIONS_CACHE_TAG}-${customerId}`,
      ],
      logLabel: 'CustomerApplications',
    });

    if (!response) {
      return [];
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch customer applications:', error);
    return [];
  }
}

/**
 * Update customer status
 */
export async function updateCustomerStatus(
  customerId: string,
  status: string
): Promise<{ success: boolean; message: string; error?: string }> {
  'use server';

  try {
    const url = apiCentralLab(`/customers/${customerId}/status`, 'v1');

    const response = await fetchApi(url, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
      logLabel: 'UpdateCustomerStatus',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to update customer status',
      };
    }

    // Revalidate caches
    await revalidateCustomerList();
    revalidateTag(`${CUSTOMER_DETAIL_CACHE_TAG}-${customerId}`, { expire: 0 });

    return {
      success: true,
      message: 'Customer status updated successfully',
    };
  } catch (error: any) {
    console.error('Failed to update customer status:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to update customer status',
    };
  }
}

/**
 * Revalidate customer list cache
 */
export async function revalidateCustomerList() {
  'use server';
  revalidateTag(CUSTOMER_LIST_CACHE_TAG, { expire: 10 });
  revalidateTag(CUSTOMER_STATS_CACHE_TAG, { expire: 10 });
}

/**
 * Revalidate customer detail cache
 */
export async function revalidateCustomerDetail(customerId: string) {
  'use server';
  revalidateTag(`${CUSTOMER_DETAIL_CACHE_TAG}-${customerId}`, { expire: 0 });
  revalidateTag(`${CUSTOMER_APPLICATIONS_CACHE_TAG}-${customerId}`, { expire: 0 });
}
