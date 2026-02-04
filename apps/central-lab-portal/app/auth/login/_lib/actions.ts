'use server';

import { type AuthConfig, type EmailLoginState, createEmailLoginAction } from '@dt/auth';

import { getConfig } from '@/lib/config';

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
  // Create and call the base login action from @dt/auth
  const baseLoginAction = await createEmailLoginAction(authConfig);
  return baseLoginAction(_prevState, formData);
}
