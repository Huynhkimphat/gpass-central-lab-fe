'server only';

import { cookies } from 'next/headers';
import { cache } from 'react';

import { fetchProfile } from '@dt/auth';

import { getAuthToken } from '@/lib/auth';
import { getConfig } from '@/lib/config';

export type AuthErrorCode = 'session_expired' | 'unauthorized' | 'auth_error';

export type GetCurrentUserResult = {
  user: Awaited<ReturnType<typeof fetchProfile>> | null;
  error?: AuthErrorCode;
};

/**
 * Check if error is an auth API error with statusCode
 */
function isAuthApiError(error: unknown): error is { statusCode: number } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'statusCode' in error &&
    typeof (error as { statusCode: unknown }).statusCode === 'number'
  );
}

/**
 * Get current user without redirecting.
 * Returns user object and optional error code
 */
export const getCurrentUserWithError = cache(async (): Promise<GetCurrentUserResult> => {
  const token = await getAuthToken();
  if (!token) {
    return { user: null };
  }

  const config = await getConfig();
  try {
    const user = await fetchProfile(token, { authUrl: config.authUrl });

    // DEV: Override profile role from dev_user_role cookie
    // Remove when Ory support super admin user
    if (config.appEnv === 'development' || config.appEnv === 'staging') {
      const cookieStore = await cookies();
      const devRole = cookieStore.get('dev_user_role')?.value;
      if (devRole && user.data) {
        user.data.role = devRole;
      }
    }

    return { user };
  } catch (error) {
    if (isAuthApiError(error)) {
      if (error.statusCode === 401) {
        return { user: null, error: 'session_expired' };
      }
      if (error.statusCode === 403) {
        return { user: null, error: 'unauthorized' };
      }
    }
    return { user: null, error: 'auth_error' };
  }
});

/**
 * Get current user without redirecting.
 * Returns null if not authenticated or if token is invalid/expired
 * @deprecated Use getCurrentUserWithError for better error handling
 */
export const getCurrentUserOrNull = cache(async () => {
  const result = await getCurrentUserWithError();
  return result.user;
});
