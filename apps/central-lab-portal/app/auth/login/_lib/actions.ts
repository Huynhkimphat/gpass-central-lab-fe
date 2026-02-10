'use server';

import {
  type AuthConfig,
  type EmailLoginState,
  PinLoginState,
  createEmailLoginAction,
  createPinLoginAction,
} from '@dt/auth';

import { getConfig } from '@/lib/config';

export async function loginEmailAction(
  _prevState: EmailLoginState | null,
  formData: FormData
): Promise<EmailLoginState> {
  const config = await getConfig();

  const authConfig: AuthConfig = {
    authUrl: config.authUrl,
    loginRedirectUrl: '/auth/callback?action=login',
    logoutRedirectUrl: '/auth/callback?action=logout',
  };
  // Create and call the base login action from @dt/auth
  const baseLoginAction = await createEmailLoginAction(authConfig);
  return baseLoginAction(_prevState, formData);
}

export async function loginPinAction(
  _prevState: PinLoginState | null,
  formData: FormData
): Promise<PinLoginState> {
  const config = await getConfig();

  const authConfig: AuthConfig = {
    authUrl: config.authUrl,
    loginRedirectUrl: '/auth/callback?action=login',
    logoutRedirectUrl: '/auth/callback?action=logout',
  };
  // Create and call the base login action from @dt/auth
  const baseLoginAction = await createPinLoginAction(authConfig);
  return baseLoginAction(_prevState, formData);
}
