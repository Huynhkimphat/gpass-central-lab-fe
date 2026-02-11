import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { getConfig } from '@/lib/config';
import type { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import {
  CUSTOMER_APPLICATIONS_CACHE_TAG,
  CUSTOMER_DETAIL_CACHE_TAG,
  CUSTOMER_LIST_CACHE_TAG,
  CUSTOMER_STATS_CACHE_TAG,
} from './config';
import {
  generateDummyCustomer,
  generateDummyCustomerApplications,
  generateDummyCustomerList,
  generateDummyCustomerStats,
} from './dummy-data';
import type {
  CustomerApplication,
  CustomerDetailResponse,
  CustomerListParams,
  CustomerListResponse,
  CustomerStatsResponse,
} from './type';
import { EMPTY_CUSTOMER_LIST_RESPONSE } from './type';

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

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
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

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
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
      cacheTags: [
        CUSTOMER_DETAIL_CACHE_TAG,
        `${CUSTOMER_DETAIL_CACHE_TAG}-${customerId}`,
      ],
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

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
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

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    console.log('[DEV] Using dummy customer applications data');
    return generateDummyCustomerApplications(customerId);
  }

  const url = apiCentralLab(`/customers/${customerId}/applications`, 'v1');

  try {
    const response = await fetchApi<{ message: string; data: CustomerApplication[] }>(
      url,
      {
        method: 'GET',
        cacheTags: [
          CUSTOMER_APPLICATIONS_CACHE_TAG,
          `${CUSTOMER_APPLICATIONS_CACHE_TAG}-${customerId}`,
        ],
        logLabel: 'CustomerApplications',
      }
    );

    if (!response) {
      return [];
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch customer applications:', error);
    return [];
  }
}
