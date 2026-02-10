/**
 * Auth Constants
 * Shared constants for authentication across applications
 */

/**
 * Default cookie name for session token
 */
export const TOKEN_COOKIE_NAME = 'credentials';

/**
 * Default cookie name for access token (used in Authorization header)
 */
export const ACCESS_TOKEN_COOKIE_NAME = 'accessToken';

/**
 * Default cookie max age (1 week in seconds)
 */
export const DEFAULT_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

/**
 * Default redirect URL after successful login
 */
export const DEFAULT_LOGIN_REDIRECT = '/auth/callback?action=login';

/**
 * Default redirect URL after logout
 */
export const DEFAULT_LOGOUT_REDIRECT = '/auth/callback?action=logout';

/**
 * API endpoints for Ory authentication
 */
export const AUTH_ENDPOINTS = {
  LOGIN_EMAIL: '/v1/login/email',
  LOGIN_PIN: '/v1/login/pin',
  LOGIN_OTP_REQUEST: '/v1/login/otp/request',
  LOGIN_OTP_VERIFY: '/v1/login/otp/verify',
  LOGOUT: '/v1/logout',
  REFRESH: '/v1/refresh',
  PROFILE_ME: '/v1/profiles/me',
} as const;

/**
 * Error message keys from Ory API
 */
export const AUTH_ERROR_KEYS = {
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  ACCOUNT_LOCKED: 'ACCOUNT_LOCKED',
  ACCOUNT_NOT_FOUND: 'ACCOUNT_NOT_FOUND',
  INVALID_PIN: 'INVALID_PIN',
  SESSION_EXPIRED: 'SESSION_EXPIRED',
  INVALID_OTP: 'INVALID_OTP',
  OTP_EXPIRED: 'OTP_EXPIRED',
  OTP_RATE_LIMITED: 'OTP_RATE_LIMITED',
} as const;
