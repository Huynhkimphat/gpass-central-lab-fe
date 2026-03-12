'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { Route } from 'next';

import {
  type AuthConfig,
  type EmailLoginState,
  type OtpLoginState,
  createEmailLoginAction,
  createOtpRequestAction,
  createOtpVerifyAction,
} from '@dt/auth';

import { getConfig } from '@/lib/config';

function buildAuthConfig(
  config: Awaited<ReturnType<typeof getConfig>>,
  callbackUrl?: string
): AuthConfig {
  const loginUrl = callbackUrl
    ? `/auth/callback?action=login&callbackUrl=${encodeURIComponent(callbackUrl)}`
    : '/auth/callback?action=login';

  return {
    authUrl: config.authUrl,
    loginRedirectUrl: loginUrl,
    logoutRedirectUrl: '/auth/callback?action=logout',
  };
}

export async function loginEmailAction(
  _prevState: EmailLoginState | null,
  formData: FormData
): Promise<EmailLoginState> {
  const config = await getConfig();
  const callbackUrl = formData.get('callbackUrl') as string;

  // DEV: Store selected role in cookie for profile bypass
  // Remove when Ory support super admin user
  if (config.appEnv === 'development' || config.appEnv === 'staging') {
    const role = formData.get('role') as string;
    if (role) {
      const cookieStore = await cookies();
      cookieStore.set('dev_user_role', role, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      });
    }
  }

  // Create and call the base login action from @dt/auth
  const authConfig = buildAuthConfig(config, callbackUrl);
  const baseLoginAction = await createEmailLoginAction(authConfig);
  return baseLoginAction(_prevState, formData);
}

export async function requestOtpAction(
  _prevState: OtpLoginState | null,
  formData: FormData
): Promise<OtpLoginState> {
  const config = await getConfig();
  const callbackUrl = formData.get('callbackUrl') as string;

  // DEV: Skip API call and simulate OTP sent
  if (config.appEnv === 'development') {
    const email = formData.get('email') as string;
    console.log(`[DEV] OTP requested for: ${email}. Use code: 123456`);
    return {
      step: 'verify',
      success: true,
      email,
      callbackUrl,
    };
  }

  const authConfig = buildAuthConfig(config, callbackUrl);
  const baseAction = await createOtpRequestAction(authConfig);
  const result = await baseAction(_prevState, formData);

  // Preserve callbackUrl in result
  return { ...result, callbackUrl };
}

export async function verifyOtpAction(
  _prevState: OtpLoginState | null,
  formData: FormData
): Promise<OtpLoginState> {
  const config = await getConfig();
  const email = formData.get('email') as string;
  const callbackUrl = formData.get('callbackUrl') as string;

  // DEV: Accept dummy OTP code 123456
  if (config.appEnv === 'development') {
    const otp = formData.get('otp') as string;
    if (otp === '123456') {
      const cookieStore = await cookies();
      const cookieOptions = {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      };
      cookieStore.set('credentials', config.token || 'dev-session-token', cookieOptions);
      cookieStore.set('accessToken', config.token || 'dev-session-token', cookieOptions);
      console.log(`[DEV] OTP verified for: ${email}`);

      const loginUrl = (callbackUrl
        ? `/auth/callback?action=login&callbackUrl=${encodeURIComponent(callbackUrl)}`
        : '/auth/callback?action=login') as Route;
      redirect(loginUrl);
    }
    return {
      step: 'verify',
      success: false,
      email,
      error: 'Invalid OTP code. In dev mode, use 123456.',
      callbackUrl,
    };
  }

  const authConfig = buildAuthConfig(config, callbackUrl);
  const baseAction = await createOtpVerifyAction(authConfig);
  return baseAction(_prevState, formData);
}
