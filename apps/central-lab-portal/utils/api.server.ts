'server only';

import { cache } from 'react';

import { fetchProfile } from '@dt/auth';

import { getAuthToken } from '@/lib/auth';
import { getConfig } from '@/lib/config';

/**
 * Get current user without redirecting.
 * Returns null if not authenticated
 */
export const getCurrentUserOrNull = cache(async () => {
  const token = await getAuthToken();
  if (!token) {
    return null;
  }

  const config = getConfig();
  return await fetchProfile(token, { authUrl: config.authUrl });
});
