/**
 * Dummy Data Generator for Transactions & Invoices
 * Used for development and testing
 */

import {
  type ApplicationItem,
  EMPTY_TRANSACTION_LIST_RESPONSE,
  type InvoiceData,
  type InvoiceItem,
  InvoiceStatus,
  PaymentMethod,
  type TransactionData,
  type TransactionListParams,
  type TransactionListResponse,
  type TransactionStatsData,
  TransactionStatus,
} from './type';

// Sample names for contacts
const SAMPLE_NAMES = [
  'Somchai Prasert',
  'Nattaya Suksan',
  'Wichai Phanomwan',
  'Pranee Thongchai',
  'Anong Rattanakorn',
  'Surasak Boonmee',
  'Malai Srisawat',
  'Prasit Wongsawan',
  'Kamol Chaiyasit',
  'Busaba Phetcharat',
  'Somsak Intaraprasit',
  'Wipaporn Sae-tang',
  'Thaworn Jaidee',
  'Orathai Phongsri',
  'Chanchai Meesuk',
];

// Sample email domains
const EMAIL_DOMAINS = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 'company.co.th'];

// Sample application item names
const APPLICATION_ITEMS = [
  { name: 'Soil Analysis - Basic', type: 'soil' },
  { name: 'Soil Analysis - Complete', type: 'soil' },
  { name: 'Water Quality Test', type: 'water' },
  { name: 'Pesticide Residue Test', type: 'pesticide' },
  { name: 'Heavy Metal Analysis', type: 'metal' },
  { name: 'Fertilizer Composition', type: 'fertilizer' },
  { name: 'Organic Certification', type: 'certification' },
  { name: 'GAP Compliance Check', type: 'compliance' },
  { name: 'Product Quality Test', type: 'product' },
  { name: 'Durian Export Analysis', type: 'export' },
];

// Sample failure reasons
const FAILURE_REASONS = [
  'Insufficient funds',
  'Card declined',
  'Payment timeout',
  'Invalid card number',
  'Bank rejection',
  'Network error',
  'Authentication failed',
];

// Sample memo texts
const SAMPLE_MEMOS = [
  'Thank you for your business',
  'Payment for lab testing services',
  'Invoice for soil analysis services',
  'Central Lab - Testing Services',
  'Agricultural testing and certification',
];

/**
 * Generate a random date within the last N days
 */
function randomDate(daysBack: number = 90): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysBack));
  return date.toISOString();
}

/**
 * Generate a random order reference
 */
function generateOrderRef(index: number): string {
  const year = new Date().getFullYear();
  const num = String(index + 1).padStart(5, '0');
  return `CLT-${year}-${num}`;
}

/**
 * Generate a random invoice number
 */
function generateInvoiceNumber(index: number): string {
  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, '0');
  const num = String(index + 1).padStart(4, '0');
  return `INV-${year}${month}-${num}`;
}

/**
 * Generate a random email from name
 */
function generateEmail(name: string): string {
  const domain = EMAIL_DOMAINS[Math.floor(Math.random() * EMAIL_DOMAINS.length)];
  const nameParts = name.toLowerCase().split(' ');
  return `${nameParts[0]}.${nameParts[1]?.charAt(0) || 'x'}@${domain}`;
}

/**
 * Generate random application items
 */
function generateApplicationItems(): ApplicationItem[] {
  const count = Math.floor(Math.random() * 3) + 1;
  const items: ApplicationItem[] = [];
  const usedIndices = new Set<number>();

  for (let i = 0; i < count; i++) {
    let idx: number;
    do {
      idx = Math.floor(Math.random() * APPLICATION_ITEMS.length);
    } while (usedIndices.has(idx));
    usedIndices.add(idx);

    const item = APPLICATION_ITEMS[idx];
    items.push({
      id: `item-${idx}-${i}`,
      name: item.name,
      type: item.type,
      quantity: Math.floor(Math.random() * 5) + 1,
    });
  }

  return items;
}

/**
 * Generate a random payment method
 */
function randomPaymentMethod(): PaymentMethod {
  const methods = Object.values(PaymentMethod);
  return methods[Math.floor(Math.random() * methods.length)];
}

/**
 * Generate a random transaction status with weighted distribution
 */
function randomTransactionStatus(): TransactionStatus {
  const rand = Math.random();
  if (rand < 0.7) return TransactionStatus.PAID;
  if (rand < 0.85) return TransactionStatus.FAILED;
  if (rand < 0.95) return TransactionStatus.PENDING;
  return TransactionStatus.REFUNDED;
}

/**
 * Generate a single dummy transaction
 */
export function generateDummyTransaction(index: number): TransactionData {
  const name = SAMPLE_NAMES[index % SAMPLE_NAMES.length];
  const status = randomTransactionStatus();
  const paymentMethod = randomPaymentMethod();
  const amount = Math.floor(Math.random() * 15000) + 500;
  const date = randomDate();

  const invoiceStatus =
    status === TransactionStatus.PAID
      ? InvoiceStatus.PAID
      : status === TransactionStatus.PENDING
        ? InvoiceStatus.UNPAID
        : status === TransactionStatus.REFUNDED
          ? InvoiceStatus.CANCELLED
          : InvoiceStatus.UNPAID;

  return {
    id: `txn-${index + 1}`,
    orderRef: generateOrderRef(index),
    date,
    contact: {
      name,
      email: generateEmail(name),
      phone: `08${Math.floor(Math.random() * 100000000)
        .toString()
        .padStart(8, '0')}`,
    },
    applicationItems: generateApplicationItems(),
    status,
    failureReason:
      status === TransactionStatus.FAILED
        ? FAILURE_REASONS[Math.floor(Math.random() * FAILURE_REASONS.length)]
        : undefined,
    payment: {
      amount,
      currency: 'THB',
      method: paymentMethod,
      last4:
        paymentMethod === PaymentMethod.CREDIT_CARD
          ? Math.floor(Math.random() * 10000)
              .toString()
              .padStart(4, '0')
          : undefined,
      bankName:
        paymentMethod === PaymentMethod.BANK_TRANSFER
          ? ['Bangkok Bank', 'Kasikorn Bank', 'SCB', 'Krungthai Bank'][
              Math.floor(Math.random() * 4)
            ]
          : undefined,
    },
    invoice: {
      id: `inv-${index + 1}`,
      number: generateInvoiceNumber(index),
      status: invoiceStatus,
    },
    createdAt: date,
    updatedAt: date,
  };
}

/**
 * Generate a dummy transaction list with pagination and filtering
 */
export function generateDummyTransactionList(
  page: number = 1,
  size: number = 20,
  filters?: Partial<TransactionListParams>
): TransactionListResponse {
  // Generate base transactions
  const allTransactions: TransactionData[] = [];
  for (let i = 0; i < 150; i++) {
    allTransactions.push(generateDummyTransaction(i));
  }

  // Apply filters
  let filtered = allTransactions;

  if (filters?.q) {
    const query = filters.q.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.contact.email.toLowerCase().includes(query) ||
        t.orderRef.toLowerCase().includes(query) ||
        t.contact.name.toLowerCase().includes(query)
    );
  }

  if (filters?.status) {
    filtered = filtered.filter((t) => t.status === filters.status);
  }

  if (filters?.paymentMethod) {
    filtered = filtered.filter((t) => t.payment.method === filters.paymentMethod);
  }

  if (filters?.fromDate) {
    const fromDate = new Date(filters.fromDate);
    filtered = filtered.filter((t) => new Date(t.date) >= fromDate);
  }

  if (filters?.toDate) {
    const toDate = new Date(filters.toDate);
    filtered = filtered.filter((t) => new Date(t.date) <= toDate);
  }

  // Sort by date descending by default
  filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Apply sorting if specified
  if (filters?.sortBy) {
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (filters.sortBy) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'orderRef':
          comparison = a.orderRef.localeCompare(b.orderRef);
          break;
        case 'amount':
          comparison = a.payment.amount - b.payment.amount;
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
        default:
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / size);

  // Paginate
  const startIndex = (page - 1) * size;
  const paginated = filtered.slice(startIndex, startIndex + size);

  if (paginated.length === 0 && page > 1) {
    return EMPTY_TRANSACTION_LIST_RESPONSE;
  }

  return {
    message: 'Success',
    data: paginated,
    pagination: {
      page,
      pageSize: size,
      total,
      totalPages,
    },
  };
}

/**
 * Generate dummy transaction statistics
 */
export function generateDummyTransactionStats(): TransactionStatsData {
  const paidCount = 105;
  const failedCount = 22;
  const pendingCount = 15;
  const refundedCount = 8;

  const paidAmount = 1250000;
  const failedAmount = 85000;
  const pendingAmount = 45000;
  const refundedAmount = 32000;

  return {
    totalTransactions: paidCount + failedCount + pendingCount + refundedCount,
    totalRevenue: paidAmount,
    currency: 'THB',
    paidCount,
    failedCount,
    pendingCount,
    refundedCount,
    paidAmount,
    failedAmount,
    pendingAmount,
    refundedAmount,
    byPaymentMethod: {
      [PaymentMethod.CREDIT_CARD]: { count: 65, amount: 750000 },
      [PaymentMethod.BANK_TRANSFER]: { count: 45, amount: 380000 },
      [PaymentMethod.PROMPTPAY]: { count: 28, amount: 95000 },
      [PaymentMethod.CASH]: { count: 8, amount: 18000 },
      [PaymentMethod.CREDIT]: { count: 4, amount: 7000 },
    },
  };
}

/**
 * Generate invoice items from application items
 */
function generateInvoiceItems(applicationItems: ApplicationItem[]): InvoiceItem[] {
  return applicationItems.map((item, index) => {
    const unitPrice = Math.floor(Math.random() * 3000) + 500;
    const quantity = item.quantity || 1;
    return {
      id: `inv-item-${index + 1}`,
      date: randomDate(30),
      name: item.name,
      description: `${item.type} testing service`,
      quantity,
      unitPrice,
      price: unitPrice * quantity,
    };
  });
}

/**
 * Generate a dummy invoice by transaction ID
 */
export function generateDummyInvoice(transactionId: string): InvoiceData {
  // Extract index from transaction ID
  const index = parseInt(transactionId.replace('txn-', '').replace('inv-', ''), 10) - 1 || 0;
  const transaction = generateDummyTransaction(index);

  const items = generateInvoiceItems(transaction.applicationItems);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = 0.07;
  const tax = Math.round(subtotal * taxRate);
  const totalDue = subtotal + tax;

  const isPaid = transaction.status === TransactionStatus.PAID;
  const amountPaid = isPaid ? totalDue : 0;

  return {
    id: transaction.invoice.id,
    invoiceNumber: transaction.invoice.number,
    status: transaction.invoice.status,
    amount: totalDue,
    currency: 'THB',
    paymentDate: isPaid ? transaction.date : undefined,
    paymentMethod: isPaid ? transaction.payment.method : undefined,
    toEmail: transaction.contact.email,
    toName: transaction.contact.name,
    toAddress: '123 Sample Street, Bangkok 10110, Thailand',
    from: 'Central Lab Portal',
    fromAddress: '456 Lab Building, Chatuchak, Bangkok 10900, Thailand',
    memo: SAMPLE_MEMOS[Math.floor(Math.random() * SAMPLE_MEMOS.length)],
    items,
    subtotal,
    tax,
    taxRate,
    totalDue,
    amountPaid,
    amountRemaining: totalDue - amountPaid,
    createdAt: transaction.createdAt,
    dueDate: new Date(new Date(transaction.createdAt).getTime() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0],
    paidAt: isPaid ? transaction.date : undefined,
    transactionId: transaction.id,
    orderRef: transaction.orderRef,
  };
}
