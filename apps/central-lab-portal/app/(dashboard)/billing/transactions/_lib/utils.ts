/**
 * Utility functions for Transactions
 */

import { format, parseISO } from 'date-fns';

import { CURRENCY_FORMAT_OPTIONS, DATE_FORMAT, DATETIME_FORMAT, DEFAULT_PAGE_SIZE } from './config';
import type { TransactionListParams } from './type';

/**
 * Parse search params from URL to typed query object
 */
export function parseSearchParams(
  params: Record<string, string | string[] | undefined>
): TransactionListParams {
  return {
    page: params.page ? parseInt(params.page as string, 10) : 1,
    size: params.size ? parseInt(params.size as string, 10) : DEFAULT_PAGE_SIZE,
    q: (params.q as string) || undefined,
    status: (params.status as string) || undefined,
    fromDate: (params.fromDate as string) || undefined,
    toDate: (params.toDate as string) || undefined,
    paymentMethod: (params.paymentMethod as string) || undefined,
    sortBy: (params.sortBy as TransactionListParams['sortBy']) || undefined,
    sortOrder: (params.sortOrder as 'asc' | 'desc') || undefined,
  };
}

/**
 * Convert parsed params to API params (remove undefined values)
 */
export function toApiParams(
  params: TransactionListParams
): Partial<TransactionListParams> {
  const apiParams: Partial<TransactionListParams> = {};

  if (params.page && params.page > 1) apiParams.page = params.page;
  if (params.size && params.size !== DEFAULT_PAGE_SIZE) apiParams.size = params.size;
  if (params.q) apiParams.q = params.q;
  if (params.status) apiParams.status = params.status;
  if (params.fromDate) apiParams.fromDate = params.fromDate;
  if (params.toDate) apiParams.toDate = params.toDate;
  if (params.paymentMethod) apiParams.paymentMethod = params.paymentMethod;
  if (params.sortBy) apiParams.sortBy = params.sortBy;
  if (params.sortOrder) apiParams.sortOrder = params.sortOrder;

  return apiParams;
}

/**
 * Format currency amount to Thai Baht
 */
export function formatCurrency(amount: number, currency: string = 'THB'): string {
  return new Intl.NumberFormat('th-TH', {
    ...CURRENCY_FORMAT_OPTIONS,
    currency,
  }).format(amount);
}

/**
 * Format number without currency symbol
 */
export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format date string to display format
 */
export function formatTransactionDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, DATE_FORMAT);
  } catch {
    return dateString;
  }
}

/**
 * Format datetime string to display format
 */
export function formatTransactionDateTime(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, DATETIME_FORMAT);
  } catch {
    return dateString;
  }
}

/**
 * Format date for API (YYYY-MM-DD)
 */
export function formatDateForApi(date: Date | string): string {
  if (typeof date === 'string') {
    return date.split('T')[0];
  }
  return format(date, 'yyyy-MM-dd');
}

/**
 * Get payment method display label
 */
export function getPaymentMethodLabel(method: string): string {
  const labels: Record<string, string> = {
    credit_card: 'Credit Card',
    bank_transfer: 'Bank Transfer',
    cash: 'Cash',
    credit: 'Credit',
    promptpay: 'PromptPay',
  };
  return labels[method] || method;
}

/**
 * Mask card number showing only last 4 digits
 */
export function maskCardNumber(last4?: string): string {
  if (!last4) return '****';
  return `•••• ${last4}`;
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}
