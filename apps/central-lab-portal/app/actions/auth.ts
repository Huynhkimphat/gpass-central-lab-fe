'use server';

import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import { clearAuthCookies, getAuthToken } from '@/lib/auth';
import { User } from '@/types/user';
import { fetchMe, getDummyUser } from '@/utils/api.server';

/**
 * Clear auth cookies and redirect to login
 */
export const logout = async function () {
  await clearAuthCookies();

  await new Promise((resolve) => setTimeout(resolve, 500));

  // Revalidate user cache
  revalidateTag('user-me', { expire: 0 });
  redirect('/login');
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
export const getCurrentUserOrNull = cache(async (): Promise<User | null> => {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  // For development: use dummy user
  if (process.env.NODE_ENV === 'development') {
    return getDummyUser();
  }

  return await fetchMe();
});
