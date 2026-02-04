/**
 * @dt/auth - Reusable authentication package for Ory integration
 *
 * @example
 * ```ts
 * // Server action setup
 * import { createEmailLoginAction, createPinLoginAction, logoutAction } from '@dt/auth';
 *
 * const authConfig = {
 *   authUrl: process.env.AUTH_URL!,
 *   loginRedirectUrl: '/dashboard',
 * };
 *
 * export const loginAction = createEmailLoginAction(authConfig);
 * export const pinLoginAction = createPinLoginAction(authConfig);
 *
 * // Logout can be called directly from Client Components
 * // await logoutAction('/login');
 * ```
 */

// Types
export type {
  AuthConfig,
  EmailCredentials,
  EmailLoginState,
  LoginResponse,
  LoginState,
  OryApiResponse,
  OrySessionData,
  PinCredentials,
  PinLoginState,
  ProfileResponse,
  UserProfile,
} from './types';

// Constants
export {
  ACCESS_TOKEN_COOKIE_NAME,
  AUTH_ENDPOINTS,
  AUTH_ERROR_KEYS,
  DEFAULT_COOKIE_MAX_AGE,
  DEFAULT_LOGIN_REDIRECT,
  DEFAULT_LOGOUT_REDIRECT,
  TOKEN_COOKIE_NAME,
} from './constants';

// Schemas
export {
  emailLoginSchema,
  pinLoginSchema,
  validateEmailLogin,
  validatePinLogin,
} from './schemas';
export type { EmailLoginInput, PinLoginInput } from './schemas';

// API functions
export {
  AuthApiError,
  fetchProfile,
  loginWithEmail,
  loginWithPin,
  refreshSession,
} from './api';

// Server actions
export { createEmailLoginAction } from './actions/login-email';
export { createPinLoginAction } from './actions/login-pin';
export { logoutAction } from './actions/logout';

export { clearAuthCookies, getAccessToken, getAuthToken, isAuthenticated } from './utils';
