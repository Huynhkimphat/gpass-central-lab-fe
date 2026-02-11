import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { getConfig } from '@/lib/config';
import type { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import {
  INVOICE_DETAIL_CACHE_TAG,
  TRANSACTION_LIST_CACHE_TAG,
  TRANSACTION_STATS_CACHE_TAG,
} from './config';
import {
  generateDummyInvoice,
  generateDummyTransactionList,
  generateDummyTransactionStats,
} from './dummy-data';
import type {
  InvoiceData,
  InvoiceDetailResponse,
  TransactionListParams,
  TransactionListResponse,
  TransactionStatsData,
  TransactionStatsResponse,
} from './type';
import {
  EMPTY_INVOICE,
  EMPTY_TRANSACTION_LIST_RESPONSE,
  EMPTY_TRANSACTION_STATS,
} from './type';

/**
 * Get transaction list with server-side caching
 * Request-level deduplication via React cache()
 */
export const getTransactionList = cache(
  async (reqParams?: Partial<TransactionListParams>) => {
    return getTransactionListCached(reqParams);
  }
);

/**
 * Cached function with "use cache" directive
 * Fetches transaction list from API
 */
async function getTransactionListCached(
  params?: Partial<TransactionListParams>
): Promise<TransactionListResponse> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    const result = generateDummyTransactionList(
      params?.page || 1,
      params?.size || 20,
      params
    );
    console.log(
      '[DEV] Transaction list - using dummy data',
      JSON.stringify(result, null, 2)
    );
    return result;
  }

  const url = apiCentralLab('/transactions', 'v1');

  try {
    const response = await fetchApi<TransactionListResponse>(url, {
      method: 'GET',
      params: params as unknown as QueryParamsFilter,
      cacheTags: [TRANSACTION_LIST_CACHE_TAG],
      logLabel: 'TransactionList',
    });

    if (!response) {
      return EMPTY_TRANSACTION_LIST_RESPONSE;
    }

    return response;
  } catch (error) {
    console.error('Failed to fetch transaction list:', error);
    return EMPTY_TRANSACTION_LIST_RESPONSE;
  }
}

/**
 * Get transaction statistics
 */
export const getTransactionStats = cache(async () => {
  return getTransactionStatsCached();
});

/**
 * Cached function for transaction statistics
 */
async function getTransactionStatsCached(): Promise<TransactionStatsData> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    const result = generateDummyTransactionStats();
    console.log(
      '[DEV] Transaction stats - using dummy data',
      JSON.stringify(result, null, 2)
    );
    return result;
  }

  const url = apiCentralLab('/transactions/stats', 'v1');

  try {
    const response = await fetchApi<TransactionStatsResponse>(url, {
      method: 'GET',
      cacheTags: [TRANSACTION_STATS_CACHE_TAG],
      logLabel: 'TransactionStats',
    });

    if (!response) {
      return EMPTY_TRANSACTION_STATS;
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch transaction stats:', error);
    return EMPTY_TRANSACTION_STATS;
  }
}

/**
 * Get invoice detail by ID
 */
export const getInvoiceDetail = cache(async (invoiceId: string) => {
  return getInvoiceDetailCached(invoiceId);
});

/**
 * Cached function for invoice detail
 */
async function getInvoiceDetailCached(invoiceId: string): Promise<InvoiceData> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    const result = generateDummyInvoice(invoiceId);
    console.log('[DEV] Using dummy invoice data', JSON.stringify(result, null, 2));
    return result;
  }

  const url = apiCentralLab(`/invoices/${invoiceId}`, 'v1');

  try {
    const response = await fetchApi<InvoiceDetailResponse>(url, {
      method: 'GET',
      cacheTags: [INVOICE_DETAIL_CACHE_TAG, `${INVOICE_DETAIL_CACHE_TAG}-${invoiceId}`],
      logLabel: 'InvoiceDetail',
    });

    if (!response) {
      throw new Error('Invoice not found');
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch invoice detail:', error);
    return EMPTY_INVOICE;
  }
}
