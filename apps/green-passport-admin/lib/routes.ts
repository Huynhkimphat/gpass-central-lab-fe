/**
 * Centralized route definitions for the Green Passport Admin application.
 * 
 * This file provides type-safe route constants for use with Next.js router.
 * Note: The basePath ('/green-passport-admin') is automatically handled by Next.js
 * when typedRoutes is enabled, so routes here are relative to the basePath.
 * 
 * ## Usage
 * 
 * ### Basic Navigation
 * ```tsx
 * import { ROUTES } from '@/lib/routes';
 * import { useRouter } from 'next/navigation';
 * 
 * const router = useRouter();
 * 
 * // Navigate to a list page
 * router.push(ROUTES.ACCOUNT.LIST as any);
 * 
 * // Navigate to a detail page
 * router.push(ROUTES.ACCOUNT.DETAIL('user-123') as any);
 * ```
 * 
 * ### Why the 'as any' assertion?
 * Next.js typed routes (typedRoutes: true) uses a strict RouteImpl type that doesn't
 * accept const string literals from external modules. The 'as any' assertion is a
 * workaround for this TypeScript limitation. The routes are still validated at runtime
 * and provide better maintainability than hardcoded strings.
 * 
 * ### Alternative: Direct strings
 * If you prefer to avoid type assertions, you can use the routes as reference:
 * ```tsx
 * // Use the constant as a reference for the correct path
 * router.push('/report' as const);  // Based on ROUTES.REPORT.LIST
 * ```
 */

/**
 * Account management routes
 */
export const ACCOUNT_ROUTES = {
  /** Account list page */
  LIST: '/account' as const,
  /** Account detail page - requires account ID */
  DETAIL: (id: string) => `/account/${id}` as const,
} as const;

/**
 * Group management routes
 */
export const GROUP_ROUTES = {
  /** Group list page */
  LIST: '/group' as const,
  /** Group detail page - requires group ID */
  DETAIL: (id: string) => `/group/${id}` as const,
} as const;

/**
 * Post management routes
 */
export const POST_ROUTES = {
  /** Post list page */
  LIST: '/post' as const,
  /** Post detail page - requires post ID */
  DETAIL: (id: string) => `/post/${id}` as const,
} as const;

/**
 * Report management routes
 */
export const REPORT_ROUTES = {
  /** Report list page */
  LIST: '/report' as const,
  /** Report detail page - requires report ID */
  DETAIL: (id: string) => `/report/${id}` as const,
} as const;

/**
 * Settings routes
 */
export const SETTINGS_ROUTES = {
  /** Main settings page */
  INDEX: '/settings',
  /** General settings */
  GENERAL: '/settings/general',
  /** Security settings */
  SECURITY: '/settings/security',
  /** Notification settings */
  NOTIFICATIONS: '/settings/notifications',
} as const;

/**
 * Other application routes
 */
export const APP_ROUTES = {
  /** Farm list page */
  FARM_LIST: '/farm-list',
  /** Analytics page */
  ANALYTICS: '/analytics',
  /** User profile page */
  PROFILE: '/profile',
  /** Logout page */
  LOGOUT: '/logout',
  /** Dev tools page */
  DEV_TOOLS: '/dev-tools',
} as const;

/**
 * All routes organized by section
 */
export const ROUTES = {
  ACCOUNT: ACCOUNT_ROUTES,
  GROUP: GROUP_ROUTES,
  POST: POST_ROUTES,
  REPORT: REPORT_ROUTES,
  SETTINGS: SETTINGS_ROUTES,
  APP: APP_ROUTES,
} as const;

/**
 * Type helper to extract all possible route values
 */
export type RouteValue =
  | typeof ACCOUNT_ROUTES.LIST
  | ReturnType<typeof ACCOUNT_ROUTES.DETAIL>
  | typeof GROUP_ROUTES.LIST
  | ReturnType<typeof GROUP_ROUTES.DETAIL>
  | typeof POST_ROUTES.LIST
  | ReturnType<typeof POST_ROUTES.DETAIL>
  | typeof REPORT_ROUTES.LIST
  | ReturnType<typeof REPORT_ROUTES.DETAIL>
  | typeof SETTINGS_ROUTES.INDEX
  | typeof SETTINGS_ROUTES.GENERAL
  | typeof SETTINGS_ROUTES.SECURITY
  | typeof SETTINGS_ROUTES.NOTIFICATIONS
  | typeof APP_ROUTES.FARM_LIST
  | typeof APP_ROUTES.ANALYTICS
  | typeof APP_ROUTES.PROFILE
  | typeof APP_ROUTES.LOGOUT
  | typeof APP_ROUTES.DEV_TOOLS;
