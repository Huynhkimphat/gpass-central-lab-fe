/**
 * Transaction & Invoice Types
 * Based on the architecture pattern from customers and users features
 */

// Transaction status enum
export enum TransactionStatus {
  PAID = 'paid',
  FAILED = 'failed',
  PENDING = 'pending',
  REFUNDED = 'refunded',
}

// Payment method enum
export enum PaymentMethod {
  CREDIT_CARD = 'credit_card',
  BANK_TRANSFER = 'bank_transfer',
  CASH = 'cash',
  CREDIT = 'credit',
  PROMPTPAY = 'promptpay',
}

// Invoice status enum
export enum InvoiceStatus {
  PAID = 'paid',
  UNPAID = 'unpaid',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled',
}

// Contact information
export interface TransactionContact {
  name: string;
  email: string;
  phone?: string;
}

// Application item in transaction
export interface ApplicationItem {
  id: string;
  name: string;
  type: string;
  quantity?: number;
}

// Payment details
export interface PaymentDetails {
  amount: number;
  currency: string;
  method: PaymentMethod;
  last4?: string; // Last 4 digits of card
  bankName?: string;
}

// Invoice reference in transaction
export interface InvoiceReference {
  id: string;
  number: string;
  status: InvoiceStatus;
}

// Core transaction interface
export interface TransactionData {
  id: string;
  orderRef: string;
  date: string;
  contact: TransactionContact;
  applicationItems: ApplicationItem[];
  status: TransactionStatus;
  failureReason?: string;
  payment: PaymentDetails;
  invoice: InvoiceReference;
  createdAt: string;
  updatedAt?: string;
}

// Invoice line item
export interface InvoiceItem {
  id: string;
  date: string;
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  price: number;
}

// Full invoice data
export interface InvoiceData {
  id: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  amount: number;
  currency: string;
  paymentDate?: string;
  paymentMethod?: PaymentMethod;
  toEmail: string;
  toName: string;
  toAddress?: string;
  from: string;
  fromAddress?: string;
  memo?: string;
  items: InvoiceItem[];
  subtotal: number;
  tax?: number;
  taxRate?: number;
  totalDue: number;
  amountPaid: number;
  amountRemaining: number;
  createdAt: string;
  dueDate?: string;
  paidAt?: string;
  // Related transaction
  transactionId?: string;
  orderRef?: string;
}

// API request parameters for transactions list
export interface TransactionListParams {
  page?: number;
  size?: number;
  q?: string; // Search query (email, order ref)
  status?: TransactionStatus | string;
  fromDate?: string;
  toDate?: string;
  paymentMethod?: PaymentMethod | string;
  sortBy?: 'date' | 'orderRef' | 'amount' | 'status' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

// Pagination metadata
export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// API response for transaction list
export interface TransactionListResponse {
  message: string;
  data: TransactionData[];
  pagination: PaginationMeta;
}

// Transaction statistics
export interface TransactionStatsData {
  totalTransactions: number;
  totalRevenue: number;
  currency: string;
  paidCount: number;
  failedCount: number;
  pendingCount: number;
  refundedCount: number;
  paidAmount: number;
  failedAmount: number;
  pendingAmount: number;
  refundedAmount: number;
  byPaymentMethod: Record<string, { count: number; amount: number }>;
}

// API response for transaction stats
export interface TransactionStatsResponse {
  message: string;
  data: TransactionStatsData;
}

// API response for invoice detail
export interface InvoiceDetailResponse {
  message: string;
  data: InvoiceData;
}

// Page props for server components
export interface TransactionPageProps {
  searchParams: Promise<{
    page?: string;
    size?: string;
    q?: string;
    status?: string;
    fromDate?: string;
    toDate?: string;
    paymentMethod?: string;
    sortBy?: string;
    sortOrder?: string;
  }>;
}

// Invoice detail page props
export interface InvoiceDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Filter state for client components
export interface TransactionFilters {
  q?: string;
  status?: TransactionStatus | string;
  fromDate?: string;
  toDate?: string;
  paymentMethod?: PaymentMethod | string;
}

// Empty response constants
export const EMPTY_TRANSACTION_LIST_RESPONSE: TransactionListResponse = {
  message: 'No transactions found',
  data: [],
  pagination: {
    page: 1,
    pageSize: 20,
    total: 0,
    totalPages: 0,
  },
};

export const EMPTY_TRANSACTION_STATS: TransactionStatsData = {
  totalTransactions: 0,
  totalRevenue: 0,
  currency: 'THB',
  paidCount: 0,
  failedCount: 0,
  pendingCount: 0,
  refundedCount: 0,
  paidAmount: 0,
  failedAmount: 0,
  pendingAmount: 0,
  refundedAmount: 0,
  byPaymentMethod: {},
};

export const EMPTY_INVOICE: InvoiceData = {
  id: '',
  invoiceNumber: '',
  status: InvoiceStatus.UNPAID,
  amount: 0,
  currency: 'THB',
  toEmail: '',
  toName: '',
  from: '',
  items: [],
  subtotal: 0,
  totalDue: 0,
  amountPaid: 0,
  amountRemaining: 0,
  createdAt: '',
};
