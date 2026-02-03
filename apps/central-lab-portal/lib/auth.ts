'use server';

import { cookies } from 'next/headers';

import {
  clearAuthCookies as baseClearAuthCookies,
  getAccessToken,
  getAuthToken as baseGetAuthToken,
} from '@dt/auth';

/**
 * Get authentication token from cookie
 * For server-side use
 */
export const getAuthToken = baseGetAuthToken;

/**
 * Get header authorization from cookie
 * For fetch server API
 */
export const getHeaderAccessToken = getAccessToken;

/**
 * Clear authentication cookies
 * For server-side use (includes app-specific cookies like 'sidebar')
 */
export async function clearAuthCookies() {
  // Clear base auth cookies
  await baseClearAuthCookies();

  // Clear app-specific cookies
  const cookieStore = await cookies();
  if (cookieStore.has('sidebar')) {
    cookieStore.delete('sidebar');
  }
}
