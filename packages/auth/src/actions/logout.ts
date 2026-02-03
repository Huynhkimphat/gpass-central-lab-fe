'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import {
  ACCESS_TOKEN_COOKIE_NAME,
  DEFAULT_LOGOUT_REDIRECT,
  TOKEN_COOKIE_NAME,
} from '../constants';
import type { AuthConfig } from '../types';

/**
 * Create a logout server action with custom configuration
 *
 * @example
 * ```ts
 * // In your app's actions file
 * import { createLogoutAction } from '@dt/auth/actions/logout';
 *
 * export const logoutAction = createLogoutAction({
 *   authUrl: process.env.AUTH_URL!,
 *   logoutRedirectUrl: '/login',
 * });
 * ```
 */
export async function createLogoutAction(config: AuthConfig) {
  return async function logoutAction(): Promise<void> {
    const cookieStore = await cookies();

    // Clear auth cookies
    const cookiesToClear = [
      config.tokenCookieName ?? TOKEN_COOKIE_NAME,
      config.accessTokenCookieName ?? ACCESS_TOKEN_COOKIE_NAME,
    ];

    for (const cookieName of cookiesToClear) {
      if (cookieStore.has(cookieName)) {
        cookieStore.delete(cookieName);
      }
    }

    // Redirect to login page
    redirect((config.logoutRedirectUrl ?? DEFAULT_LOGOUT_REDIRECT) as '/');
  };
}

/**
 * Get authentication token from cookie
 * For server-side use
 */
export async function getAuthToken(config?: Partial<AuthConfig>): Promise<string | null> {
  const cookieStore = await cookies();
  const tokenName = config?.tokenCookieName ?? TOKEN_COOKIE_NAME;
  return cookieStore.get(tokenName)?.value ?? null;
}

/**
 * Get access token from cookie
 * For use in Authorization header
 */
export async function getAccessToken(
  config?: Partial<AuthConfig>
): Promise<string | null> {
  const cookieStore = await cookies();
  const tokenName = config?.accessTokenCookieName ?? ACCESS_TOKEN_COOKIE_NAME;
  return cookieStore.get(tokenName)?.value ?? null;
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(config?: Partial<AuthConfig>): Promise<boolean> {
  const token = await getAuthToken(config);
  return token !== null;
}

/**
 * Clear all auth cookies without redirect
 * Useful for custom logout flows
 */
export async function clearAuthCookies(config?: Partial<AuthConfig>): Promise<void> {
  const cookieStore = await cookies();

  const cookiesToClear = [
    config?.tokenCookieName ?? TOKEN_COOKIE_NAME,
    config?.accessTokenCookieName ?? ACCESS_TOKEN_COOKIE_NAME,
  ];

  for (const cookieName of cookiesToClear) {
    if (cookieStore.has(cookieName)) {
      cookieStore.delete(cookieName);
    }
  }
}
