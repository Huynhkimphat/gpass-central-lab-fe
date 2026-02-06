'use server';

import { headers } from 'next/headers';
import { revalidateTag } from 'next/cache';

import { isSuperAdmin } from '@/lib/auth-utils';
import { CentralLabBranch } from '@/types/central-lab-form';
import { apiCentralLab } from '@/utils/api.config';
import { getCurrentUserOrNull } from '@/utils/api.server';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { AUDIT_ENDPOINTS, AUDIT_LOG_CACHE_TAG } from './config';
import type {
  AuditEvent,
  AuditUserRole,
  CreateAuditLogPayload,
  CreateAuditLogResponse,
} from './type';

/**
 * Log a branch view audit event
 * Called from server components when pages load
 */
export async function logBranchViewAudit(
  payload: CreateAuditLogPayload
): Promise<{ success: boolean; auditId?: string; error?: string }> {
  try {
    const user = await getCurrentUserOrNull();

    if (!user) {
      return { success: false, error: 'User not authenticated' };
    }

    // Determine user role for audit
    const userRole: AuditUserRole = isSuperAdmin(user) ? 'super_admin' : 'admin';

    // Get request metadata
    const headersList = await headers();
    const ipAddress =
      headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';

    // Build audit event
    const auditEvent: Omit<AuditEvent, 'id'> = {
      actionType: payload.actionType,
      userId: user.data?.id || 'unknown',
      userEmail: user.data?.email || 'unknown',
      userRole,
      branchViewed: payload.branchViewed,
      branchLabel: payload.branchLabel,
      timestamp: new Date().toISOString(),
      metadata: {
        pagePath: payload.pagePath,
        dateFilters: payload.dateFilters,
        ipAddress,
        userAgent,
      },
    };

    // Get auth context
    const ctx = await getCookieContext();
    const url = apiCentralLab(AUDIT_ENDPOINTS.CREATE, 'v1');

    const response = await fetchApi<CreateAuditLogResponse>(url, {
      ...ctx,
      method: 'POST',
      body: auditEvent,
      logLabel: 'CreateAuditLog',
    });

    // Revalidate audit log caches
    revalidateTag(AUDIT_LOG_CACHE_TAG, { expire: 0 });

    return {
      success: true,
      auditId: response.data.auditId,
    };
  } catch (error) {
    console.error('Failed to create audit log:', error);
    // Don't throw - audit logging should not break the main flow
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Log when super admin views all branches overview
 */
export async function logAllBranchesOverviewView(
  dateFilters?: { startDate?: string; endDate?: string }
): Promise<void> {
  logBranchViewAudit({
    actionType: 'VIEW_ALL_BRANCHES_OVERVIEW',
    branchViewed: 'all',
    branchLabel: 'All Branches',
    pagePath: '/overview',
    dateFilters,
  });
}

/**
 * Log when super admin views specific branch details
 */
export async function logBranchDetailsView(
  branch: CentralLabBranch,
  branchLabel: string,
  dateFilters?: { startDate?: string; endDate?: string }
): Promise<void> {
  logBranchViewAudit({
    actionType: 'VIEW_BRANCH_DETAILS',
    branchViewed: branch,
    branchLabel,
    pagePath: `/branch-details/${branch}`,
    dateFilters,
  });
}

/**
 * Log when admin views their assigned branch overview
 */
export async function logAdminBranchOverviewView(
  branch: CentralLabBranch,
  branchLabel: string,
  dateFilters?: { startDate?: string; endDate?: string }
): Promise<void> {
  logBranchViewAudit({
    actionType: 'VIEW_ADMIN_BRANCH_OVERVIEW',
    branchViewed: branch,
    branchLabel,
    pagePath: '/admin-overview',
    dateFilters,
  });
}
