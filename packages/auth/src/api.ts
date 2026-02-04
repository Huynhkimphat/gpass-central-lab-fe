import { AUTH_ENDPOINTS } from './constants';
import type {
  AuthConfig,
  EmailCredentials,
  LoginResponse,
  PinCredentials,
  ProfileResponse,
} from './types';

/**
 * Build the full API URL for auth endpoints
 */
function buildAuthUrl(config: AuthConfig, endpoint: string): string {
  const baseUrl = config.authUrl.replace(/\/$/, '');
  return `${baseUrl}${endpoint}`;
}

/**
 * Login with email and password via Ory
 */
export async function loginWithEmail(
  credentials: EmailCredentials,
  config: AuthConfig
): Promise<LoginResponse> {
  const url = buildAuthUrl(config, AUTH_ENDPOINTS.LOGIN_EMAIL);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: credentials.email,
      password: credentials.password,
    }),
    credentials: 'include',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new AuthApiError(
      errorData.message || 'Login failed',
      response.status,
      errorData.message_key
    );
  }

  return response.json();
}

/**
 * Login with phone and PIN via Ory
 */
export async function loginWithPin(
  credentials: PinCredentials,
  config: AuthConfig
): Promise<LoginResponse> {
  const url = buildAuthUrl(config, AUTH_ENDPOINTS.LOGIN_PIN);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      phone: credentials.phone,
      pin: credentials.pin,
    }),
    credentials: 'include',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new AuthApiError(
      errorData.message || 'Login failed',
      response.status,
      errorData.message_key
    );
  }

  return response.json();
}

/**
 * Refresh session token
 */
export async function refreshSession(
  refreshToken: string,
  config: AuthConfig
): Promise<LoginResponse> {
  const url = buildAuthUrl(config, AUTH_ENDPOINTS.REFRESH);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      refresh_token: refreshToken,
    }),
    credentials: 'include',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new AuthApiError(
      errorData.message || 'Session refresh failed',
      response.status,
      errorData.message_key
    );
  }

  return response.json();
}

/**
 * Fetch current user profile
 */
export async function fetchProfile(
  sessionToken: string,
  config: AuthConfig
): Promise<ProfileResponse> {
  const url = buildAuthUrl(config, AUTH_ENDPOINTS.PROFILE_ME);

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${sessionToken}`,
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new AuthApiError(
      errorData.message || 'Failed to fetch profile',
      response.status,
      errorData.message_key
    );
  }

  const data = await response.json();
  return data;
}

/**
 * Custom error class for auth API errors
 */
export class AuthApiError extends Error {
  public readonly statusCode: number;
  public readonly messageKey?: string;

  constructor(message: string, statusCode: number, messageKey?: string) {
    super(message);
    this.name = 'AuthApiError';
    this.statusCode = statusCode;
    this.messageKey = messageKey;
  }
}
