'use server';

import { Route } from 'next';
import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import { fetchProfile } from '@dt/auth';

import { clearAuthCookies, getAuthToken } from '@/lib/auth';
import { getConfig } from '@/lib/config';
import { User } from '@/types/user';
import { getDummyUser } from '@/utils/api.server';

/**
 * Clear auth cookies and return redirect path
 */
export const logout = async function (): Promise<{ redirectTo: Route }> {
  await clearAuthCookies();

  // Revalidate user cache
  revalidateTag('user-me', { expire: 0 });

  redirect('/auth/callback?action=logout');
};

/**
 * Redirect to login (alias for logout)
 */
export const redirectToLogin = async function () {
  await logout();
};

/**
 * Get current user without redirecting
 * Returns null if not authenticated
 */
export const getCurrentUserOrNull = cache(async () => {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  // For development: use dummy user
  const config = getConfig();
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    return await getDummyUser();
  }

  return await fetchProfile(token, { authUrl: config.authUrl });
});
