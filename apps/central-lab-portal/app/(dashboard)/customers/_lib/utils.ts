/**
 * Customer (Farmer) Management Utility Functions
 * Parsing, formatting, and labeling utilities
 */
import { BadgeProps } from '@/components/ui/badge';

import type { CustomerFilters, CustomerListParams, CustomerPageProps } from './type';

/**
 * Parse search params from URL into CustomerListParams
 */
export function parseSearchParams(
  params: Awaited<CustomerPageProps['searchParams']>
): CustomerListParams {
  return {
    page: params.page ? parseInt(params.page, 10) : 1,
    size: params.size ? parseInt(params.size, 10) : 20,
    q: params.q || undefined,
    status: params.status || undefined,
    type: params.type || undefined,
    province: params.province || undefined,
    certifications: params.certifications || undefined,
    assignedScientist: params.assignedScientist || undefined,
    sortBy: (params.sortBy as CustomerListParams['sortBy']) || 'customerId',
    sortOrder: (params.sortOrder as CustomerListParams['sortOrder']) || 'desc',
  };
}

/**
 * Transform UI params to API params format
 * (Can be customized based on actual API requirements)
 */
export function toApiParams(params: CustomerListParams): Record<string, any> {
  return {
    page: params.page,
    size: params.size,
    search: params.q,
    status: params.status,
    type: params.type,
    province: params.province,
    certifications: params.certifications,
    assignedScientist: params.assignedScientist,
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
  };
}

/**
 * Get customer status label
 */
export function getCustomerStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    active: 'Active',
    inactive: 'Inactive',
    pending: 'Pending',
    suspended: 'Suspended',
  };
  return labels[status.toLowerCase()] || status;
}

/**
 * Get customer status badge variant
 */
export function getCustomerStatusVariant(status: string): BadgeProps['variant'] {
  const variants: Record<string, BadgeProps['variant']> = {
    active: 'success',
    inactive: 'secondary',
    pending: 'warning',
    suspended: 'destructive',
  };
  return variants[status.toLowerCase()] || 'default';
}

/**
 * Get customer type label
 */
export function getCustomerTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    individual: 'Individual',
    cooperative: 'Cooperative',
    enterprise: 'Enterprise',
  };
  return labels[type.toLowerCase()] || type;
}

/**
 * Get customer type badge variant
 */
export function getCustomerTypeVariant(type: string): BadgeProps['variant'] {
  const variants: Record<string, BadgeProps['variant']> = {
    individual: 'success',
    cooperative: 'secondary',
    enterprise: 'warning',
  };
  return variants[type.toLowerCase()] || 'default';
}

/**
 * Get province label
 */
export function getProvinceLabel(province: string): string {
  const labels: Record<string, string> = {
    bangkok: 'Bangkok',
    chiang_mai: 'Chiang Mai',
    chonburi: 'Chonburi',
    rayong: 'Rayong',
    trat: 'Trat',
    chanthaburi: 'Chanthaburi',
  };
  return labels[province.toLowerCase()] || province;
}

/**
 * Format date (ISO string to readable format)
 */
export function formatDate(date?: string): string {
  if (!date) return '-';
  try {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '-';
  }
}

/**
 * Format date and time
 */
export function formatDateTime(date?: string): string {
  if (!date) return '-';
  try {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '-';
  }
}

/**
 * Get initials from customer name
 */
export function getCustomerInitials(customer: { name?: string }): string {
  if (!customer.name) return 'U';

  const parts = customer.name.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return (
    parts[0].charAt(0).toUpperCase() + parts[parts.length - 1].charAt(0).toUpperCase()
  );
}

/**
 * Format farm size (rai to readable format)
 */
export function formatFarmSize(sizeInRai?: number): string {
  if (!sizeInRai) return '-';
  return `${sizeInRai.toLocaleString()} rai`;
}

/**
 * Format phone number
 */
export function formatPhoneNumber(phone?: string): string {
  if (!phone) return '-';

  // Thai phone format: 0XX-XXX-XXXX
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }

  return phone;
}

/**
 * Get application status badge variant
 */
export function getApplicationStatusVariant(status: string): BadgeProps['variant'] {
  const variants: Record<string, BadgeProps['variant']> = {
    pending: 'warning',
    in_progress: 'default',
    completed: 'success',
    failed: 'destructive',
    cancelled: 'secondary',
  };
  return variants[status.toLowerCase()] || 'default';
}

/**
 * Get application status label
 */
export function getApplicationStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending: 'Pending',
    in_progress: 'In Progress',
    completed: 'Completed',
    failed: 'Failed',
    cancelled: 'Cancelled',
  };
  return labels[status.toLowerCase()] || status;
}

/**
 * Get application type label
 */
export function getApplicationTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    soil: 'Soil Test',
    water: 'Water Test',
    fertilizer: 'Fertilizer Test',
    pesticide: 'Pesticide Test',
    product: 'Product Test',
  };
  return labels[type.toLowerCase()] || type;
}

/**
 * Format completion percentage
 */
export function formatCompletionPercentage(percentage?: number): string {
  if (percentage === undefined || percentage === null) return '-';
  return `${Math.round(percentage)}%`;
}

/**
 * Get result badge variant
 */
export function getResultVariant(result?: string): BadgeProps['variant'] {
  if (!result) return 'secondary';
  const variants: Record<string, BadgeProps['variant']> = {
    pass: 'success',
    fail: 'destructive',
    pending: 'warning',
  };
  return variants[result.toLowerCase()] || 'secondary';
}

/**
 * Get result label
 */
export function getResultLabel(result?: string): string {
  if (!result) return 'N/A';
  const labels: Record<string, string> = {
    pass: 'Pass',
    fail: 'Fail',
    pending: 'Pending',
  };
  return labels[result.toLowerCase()] || result;
}

/**
 * Format application ID (e.g., "CLT-2026-0098" -> "CTL/2026-001")
 */
export function formatApplicationId(applicationId: string): string {
  if (!applicationId) return '-';

  // Handle format like "CLT-2026-0098" -> "CTL/2026-098"
  const parts = applicationId.split('-');
  if (parts.length === 3) {
    // Remove leading zeros from the last part but keep at least 3 digits
    const numPart = parts[2].replace(/^0+/, '') || '0';
    const paddedNum = numPart.padStart(3, '0');
    return `${parts[0]}/${parts[1]}-${paddedNum}`;
  }

  return applicationId;
}

/**
 * Create filter query string from filters object
 */
export function createFilterQueryString(
  filters: CustomerFilters,
  currentSearchParams: URLSearchParams
): string {
  const params = new URLSearchParams(currentSearchParams.toString());

  // Reset to page 1 when filters change
  params.set('page', '1');

  // Update or delete filter params
  Object.entries(filters).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }
  });

  return params.toString();
}

/**
 * Check if customer has active applications
 */
export function hasActiveApplications(customer: {
  pendingApplications?: number;
  totalApplications?: number;
}): boolean {
  return (customer.pendingApplications || 0) > 0;
}

/**
 * Get customer application summary text
 */
export function getApplicationSummary(customer: {
  totalApplications?: number;
  pendingApplications?: number;
  completedApplications?: number;
}): string {
  const total = customer.totalApplications || 0;
  const pending = customer.pendingApplications || 0;
  const completed = customer.completedApplications || 0;

  if (total === 0) return 'No applications';
  if (pending === 0) return `${total} application${total > 1 ? 's' : ''} (all completed)`;

  return `${total} application${total > 1 ? 's' : ''} (${pending} pending)`;
}
