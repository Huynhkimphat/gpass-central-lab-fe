'use server';

import { revalidateTag } from 'next/cache';

import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import {
  CUSTOMER_APPLICATIONS_CACHE_TAG,
  CUSTOMER_DETAIL_CACHE_TAG,
  CUSTOMER_LIST_CACHE_TAG,
  CUSTOMER_STATS_CACHE_TAG,
} from './config';

/**
 * Update customer status
 */
export async function updateCustomerStatus(
  customerId: string,
  status: string
): Promise<{ success: boolean; message: string; error?: string }> {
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
  revalidateTag(CUSTOMER_LIST_CACHE_TAG, { expire: 10 });
  revalidateTag(CUSTOMER_STATS_CACHE_TAG, { expire: 10 });
}

/**
 * Revalidate customer detail cache
 */
export async function revalidateCustomerDetail(customerId: string) {
  revalidateTag(`${CUSTOMER_DETAIL_CACHE_TAG}-${customerId}`, { expire: 0 });
  revalidateTag(`${CUSTOMER_APPLICATIONS_CACHE_TAG}-${customerId}`, { expire: 0 });
}
