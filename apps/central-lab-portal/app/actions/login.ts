'use server';

import { cookies } from 'next/headers';

import {
  type AuthConfig,
  createEmailLoginAction,
  type EmailLoginState,
} from '@dt/auth';

import { getConfig } from '@/lib/config';
import { DUMMY_USER_TYPE_COOKIE_NAME } from '@/lib/constants';

/**
 * Extended login action with app-specific logic (dummy user type cookie)
 */
export async function loginAction(
  _prevState: EmailLoginState | null,
  formData: FormData
): Promise<EmailLoginState> {
  const config = getConfig();

  const authConfig: AuthConfig = {
    authUrl: config.authUrl,
    loginRedirectUrl: '/auth/callback?action=login',
    logoutRedirectUrl: '/auth/callback?action=logout',
  };

  // Set dummy user type cookie before the base action redirects
  const cookieStore = await cookies();
  cookieStore.set(DUMMY_USER_TYPE_COOKIE_NAME, 'admin', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });

  // Create and call the base login action from @dt/auth
  const baseLoginAction = await createEmailLoginAction(authConfig);
  return baseLoginAction(_prevState, formData);
}
