import { GreenPassportAdminBranch } from '@/types/green-passport-form';

/**
 * Audit action types for branch viewing
 */
export type AuditActionType =
  | 'VIEW_ALL_BRANCHES_OVERVIEW'
  | 'VIEW_BRANCH_DETAILS'
  | 'VIEW_ADMIN_BRANCH_OVERVIEW';

/**
 * User role for audit purposes
 */
export type AuditUserRole = 'super_admin' | 'admin';

/**
 * Audit event metadata
 */
export interface AuditEventMetadata {
  pagePath?: string;
  dateFilters?: {
    startDate?: string;
    endDate?: string;
  };
  ipAddress?: string;
  userAgent?: string;
}

/**
 * Audit event payload
 */
export interface AuditEvent {
  id?: string;
  actionType: AuditActionType;
  userId: string;
  userEmail: string;
  userRole: AuditUserRole;
  branchViewed: GreenPassportAdminBranch | 'all' | null;
  branchLabel?: string;
  timestamp: string;
  metadata?: AuditEventMetadata;
}

/**
 * Request payload for creating audit log
 */
export interface CreateAuditLogPayload {
  actionType: AuditActionType;
  branchViewed: GreenPassportAdminBranch | 'all' | null;
  branchLabel?: string;
  pagePath?: string;
  dateFilters?: {
    startDate?: string;
    endDate?: string;
  };
}

/**
 * API response for audit log creation
 */
export interface CreateAuditLogResponse {
  message: string;
  data: {
    auditId: string;
    success: boolean;
  };
}
