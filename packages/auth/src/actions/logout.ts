'use server';

import { redirect } from 'next/navigation';

import { DEFAULT_LOGOUT_REDIRECT } from '../constants';
import { clearAuthCookies } from '../utils';

/**
 * Logout server action that clears auth cookies and redirects
 *
 * @example
 * ```ts
 * // In your Client Component
 * import { logoutAction } from '@dt/auth/actions/logout';
 *
 * const handleLogout = async () => {
 *   await logoutAction('/login');
 * };
 * ```
 */
export async function logoutAction(logoutRedirectUrl?: string): Promise<void> {
  await clearAuthCookies();

  // Redirect to login page
  redirect((logoutRedirectUrl ?? DEFAULT_LOGOUT_REDIRECT) as '/');
}
