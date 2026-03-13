/**
 * Ory Auth Types
 * Shared types for authentication across applications
 */

/**
 * Base API response structure from Ory
 */
export type OryApiResponse<T> = {
  request_id: string;
  code: number;
  message: string;
  message_key: string;
  data: T;
};

/**
 * Session data returned from Ory login
 */
export type OrySessionData = {
  session_id: string;
  session_token: string;
  refresh_token: string;
  identity_id: string;
};

/**
 * Login response from Ory
 */
export type LoginResponse = OryApiResponse<OrySessionData>;

/**
 * Base login state for form handling
 */
export type LoginState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
  redirectTo?: string;
  callbackUrl?: string;
};

/**
 * Email login state
 */
export type EmailLoginState = LoginState & {
  fieldErrors?: {
    email?: string[];
    password?: string[];
  };
};

/**
 * Phone/PIN login state
 */
export type PinLoginState = LoginState & {
  fieldErrors?: {
    phone?: string[];
    pin?: string[];
  };
};

/**
 * Auth configuration options
 */
export type AuthConfig = {
  /**
   * Base URL for Ory auth API
   * @example 'https://ory-oathkeeper.dt-dev.vnsilicon.cloud/api'
   */
  authUrl: string;

  /**
   * Cookie name for storing session token
   * @default 'credentials'
   */
  tokenCookieName?: string;

  /**
   * Cookie name for access token header
   * @default 'accessToken'
   */
  accessTokenCookieName?: string;

  /**
   * Cookie max age in seconds
   * @default 604800 (1 week)
   */
  cookieMaxAge?: number;

  /**
   * Redirect URL after successful login
   * @default '/auth/callback?action=login'
   */
  loginRedirectUrl?: string;

  /**
   * Redirect URL after logout
   * @default '/auth/login'
   */
  logoutRedirectUrl?: string;
};

/**
 * Credentials for email/password login
 */
export type EmailCredentials = {
  email: string;
  password: string;
};

/**
 * Credentials for phone/PIN login
 */
export type PinCredentials = {
  phone: string;
  pin: string;
};

/**
 * User profile data from /profiles/me
 */
export type UserProfile = {
  id: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  avatarUrl?: string;
  role?: string;
  permissions?: string[];
  metadata?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
};

/**
 * Profile response from Ory
 */
export type ProfileResponse = OryApiResponse<UserProfile>;

/**
 * Credentials for OTP request (step 1)
 */
export type OtpRequestCredentials = {
  email: string;
};

/**
 * Credentials for OTP verification (step 2)
 */
export type OtpVerifyCredentials = {
  email: string;
  otp: string;
};

/**
 * OTP request response (step 1 success)
 */
export type OtpRequestResponse = OryApiResponse<{
  message: string;
  expiresIn?: number;
}>;

/**
 * Combined OTP login state (used in multi-step flow)
 */
export type OtpLoginState = LoginState & {
  step: 'request' | 'verify';
  email?: string;
  fieldErrors?: {
    email?: string[];
    otp?: string[];
  };
};
