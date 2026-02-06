/**
 * Cache tags for audit-related data
 */
export const AUDIT_LOG_CACHE_TAG = 'audit-logs';
export const USER_ACTIVITY_CACHE_TAG = 'user-activity';

/**
 * Audit log API endpoint paths
 */
export const AUDIT_ENDPOINTS = {
  CREATE: '/audit/logs',
  LIST: '/audit/logs',
  USER_ACTIVITY: (userId: string) => `/audit/logs/user/${userId}`,
} as const;

/**
 * Action type labels for display
 */
export const AUDIT_ACTION_LABELS: Record<string, { en: string; th: string }> = {
  VIEW_ALL_BRANCHES_OVERVIEW: {
    en: 'Viewed all branches overview',
    th: 'ดูภาพรวมทุกสาขา',
  },
  VIEW_BRANCH_DETAILS: {
    en: 'Viewed branch details',
    th: 'ดูรายละเอียดสาขา',
  },
  VIEW_ADMIN_BRANCH_OVERVIEW: {
    en: 'Viewed assigned branch overview',
    th: 'ดูภาพรวมสาขาที่ได้รับมอบหมาย',
  },
};
