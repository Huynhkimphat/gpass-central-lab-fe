import { UserListParams, UserPageProps } from './type';

/**
 * Parse search params from URL
 */
export function parseSearchParams(
  params: Awaited<UserPageProps['searchParams']>
): UserListParams {
  return {
    page: params.page ? parseInt(params.page, 10) : 1,
    size: params.size ? parseInt(params.size, 10) : 20,
    q: params.q || undefined,
    role: params.role || undefined,
    status: params.status || undefined,
    department: params.department || undefined,
    sortBy: (params.sortBy as UserListParams['sortBy']) || 'createdAt',
    sortOrder: (params.sortOrder as 'asc' | 'desc') || 'desc',
  };
}

/**
 * Convert UI params to API params
 */
export function toApiParams(params: UserListParams) {
  return {
    page: params.page,
    size: params.size,
    q: params.q,
    role: params.role,
    status: params.status,
    department: params.department,
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
  };
}

/**
 * Get user role label
 */
export function getUserRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    admin: 'Administrator',
    scientist: 'Lab Scientist',
    clt_admin: 'CLT Admin',
    farmer: 'Farmer',
    viewer: 'Viewer',
  };
  return labels[role] || role;
}

/**
 * Get user status label
 */
export function getUserStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    active: 'Active',
    inactive: 'Inactive',
    pending: 'Pending',
    suspended: 'Suspended',
  };
  return labels[status] || status;
}

/**
 * Get user status color variant for Badge
 */
export function getUserStatusVariant(
  status: string
): 'default' | 'secondary' | 'destructive' | 'outline' {
  const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    active: 'default',
    inactive: 'secondary',
    pending: 'outline',
    suspended: 'destructive',
  };
  return variants[status] || 'secondary';
}

/**
 * Get user role color variant for Badge
 */
export function getUserRoleVariant(
  role: string
): 'default' | 'secondary' | 'destructive' | 'outline' {
  const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    admin: 'destructive',
    scientist: 'default',
    clt_admin: 'secondary',
    farmer: 'outline',
    viewer: 'outline',
  };
  return variants[role] || 'secondary';
}

/**
 * Format date for display
 */
export function formatDate(date?: string): string {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format datetime for display
 */
export function formatDateTime(date?: string): string {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
