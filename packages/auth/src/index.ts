/**
 * @dt/auth - Reusable authentication package for Ory integration
 *
 * @example
 * ```ts
 * // Server action setup (OTP-based login)
 * import { createOtpRequestAction, createOtpVerifyAction, logoutAction } from '@dt/auth';
 *
 * const authConfig = {
 *   authUrl: process.env.AUTH_URL!,
 *   loginRedirectUrl: '/dashboard',
 * };
 *
 * export const requestOtpAction = createOtpRequestAction(authConfig);
 * export const verifyOtpAction = createOtpVerifyAction(authConfig);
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
  OtpLoginState,
  OtpRequestCredentials,
  OtpRequestResponse,
  OtpVerifyCredentials,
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
  otpRequestSchema,
  otpVerifySchema,
  pinLoginSchema,
  validateEmailLogin,
  validateOtpRequest,
  validateOtpVerify,
  validatePinLogin,
} from './schemas';
export type { EmailLoginInput, OtpRequestInput, OtpVerifyInput, PinLoginInput } from './schemas';

// API functions
export {
  AuthApiError,
  fetchProfile,
  loginWithEmail,
  loginWithPin,
  refreshSession,
  requestOtp,
  verifyOtp,
} from './api';

// Server actions
export { createEmailLoginAction } from './actions/login-email';
export { createOtpRequestAction, createOtpVerifyAction } from './actions/login-otp';
export { createPinLoginAction } from './actions/login-pin';
export { logoutAction } from './actions/logout';

export { clearAuthCookies, getAccessToken, getAuthToken, isAuthenticated } from './utils';
