'use server';

import { redirect } from 'next/navigation';

import { DEFAULT_LOGOUT_REDIRECT } from '../constants';
import type { AuthConfig } from '../types';
import { clearAuthCookies } from '../utils';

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
    await clearAuthCookies();

    // Redirect to login page
    redirect((config.logoutRedirectUrl ?? DEFAULT_LOGOUT_REDIRECT) as '/');
  };
}
