/**
 * Transaction & Invoice Configuration
 * Cache tags and status configurations
 */

import type { VariantProps } from 'class-variance-authority';

import type { badgeVariants } from '@/components/ui/badge';

import { InvoiceStatus, PaymentMethod, TransactionStatus } from './type';

// Badge variant type
type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

// Cache tags for invalidation
export const TRANSACTION_LIST_CACHE_TAG = 'transaction-list';
export const TRANSACTION_STATS_CACHE_TAG = 'transaction-stats';
export const INVOICE_DETAIL_CACHE_TAG = 'invoice-detail';

// Transaction status configuration
export const TransactionStatusConfig: Record<
  TransactionStatus,
  { label: string; variant: BadgeVariant }
> = {
  [TransactionStatus.PAID]: {
    label: 'Paid',
    variant: 'success',
  },
  [TransactionStatus.FAILED]: {
    label: 'Failed',
    variant: 'destructive',
  },
  [TransactionStatus.PENDING]: {
    label: 'Pending',
    variant: 'warning',
  },
  [TransactionStatus.REFUNDED]: {
    label: 'Refunded',
    variant: 'secondary',
  },
};

// Invoice status configuration
export const InvoiceStatusConfig: Record<
  InvoiceStatus,
  { label: string; variant: BadgeVariant }
> = {
  [InvoiceStatus.PAID]: {
    label: 'Paid',
    variant: 'success',
  },
  [InvoiceStatus.UNPAID]: {
    label: 'Unpaid',
    variant: 'warning',
  },
  [InvoiceStatus.OVERDUE]: {
    label: 'Overdue',
    variant: 'destructive',
  },
  [InvoiceStatus.CANCELLED]: {
    label: 'Cancelled',
    variant: 'secondary',
  },
};

// Payment method configuration
export const PaymentMethodConfig: Record<PaymentMethod, { label: string; icon?: string }> = {
  [PaymentMethod.CREDIT_CARD]: {
    label: 'Credit Card',
    icon: 'credit-card',
  },
  [PaymentMethod.BANK_TRANSFER]: {
    label: 'Bank Transfer',
    icon: 'building-bank',
  },
  [PaymentMethod.CASH]: {
    label: 'Cash',
    icon: 'cash',
  },
  [PaymentMethod.CREDIT]: {
    label: 'Credit',
    icon: 'receipt',
  },
  [PaymentMethod.PROMPTPAY]: {
    label: 'PromptPay',
    icon: 'qrcode',
  },
};

// Default page size options
export const PAGE_SIZE_OPTIONS = [10, 20, 30, 50, 100];

// Default page size
export const DEFAULT_PAGE_SIZE = 20;

// Currency format options
export const CURRENCY_FORMAT_OPTIONS: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'THB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
};

// Date format options
export const DATE_FORMAT = 'dd MMM yyyy';
export const DATETIME_FORMAT = 'dd MMM yyyy HH:mm';
