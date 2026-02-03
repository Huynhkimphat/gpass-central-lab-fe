'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { AuthApiError, loginWithPin } from '../api';
import {
  ACCESS_TOKEN_COOKIE_NAME,
  DEFAULT_COOKIE_MAX_AGE,
  DEFAULT_LOGIN_REDIRECT,
  TOKEN_COOKIE_NAME,
} from '../constants';
import { pinLoginSchema } from '../schemas';
import type { AuthConfig, PinLoginState } from '../types';

/**
 * Create a phone/PIN login server action with custom configuration
 *
 * @example
 * ```ts
 * // In your app's actions file
 * import { createPinLoginAction } from '@dt/auth/actions/login-pin';
 *
 * export const pinLoginAction = createPinLoginAction({
 *   authUrl: process.env.AUTH_URL!,
 *   loginRedirectUrl: '/dashboard',
 * });
 * ```
 */
export async function createPinLoginAction(config: AuthConfig) {
  return async function pinLoginAction(
    _prevState: PinLoginState | null,
    formData: FormData
  ): Promise<PinLoginState> {
    try {
      const phone = formData.get('phone') as string;
      const pin = formData.get('pin') as string;

      // Validate with Zod
      const validationResult = pinLoginSchema.safeParse({ phone, pin });

      if (!validationResult.success) {
        return {
          success: false,
          error: 'Validation failed',
          fieldErrors: validationResult.error.flatten().fieldErrors,
        };
      }

      const { phone: validPhone, pin: validPin } = validationResult.data;

      // Call Ory auth API
      const response = await loginWithPin({ phone: validPhone, pin: validPin }, config);

      // Set cookies
      const cookieStore = await cookies();
      const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: config.cookieMaxAge ?? DEFAULT_COOKIE_MAX_AGE,
        path: '/',
      };

      cookieStore.set(
        config.tokenCookieName ?? TOKEN_COOKIE_NAME,
        response.data.session_token,
        cookieOptions
      );

      cookieStore.set(
        config.accessTokenCookieName ?? ACCESS_TOKEN_COOKIE_NAME,
        response.data.session_token,
        cookieOptions
      );

      // Redirect on success
      redirect((config.loginRedirectUrl ?? DEFAULT_LOGIN_REDIRECT) as '/');
    } catch (error) {
      // Re-throw redirect errors
      if (
        error &&
        typeof error === 'object' &&
        'digest' in error &&
        typeof error.digest === 'string' &&
        error.digest.startsWith('NEXT_REDIRECT')
      ) {
        throw error;
      }

      // Handle auth API errors
      if (error instanceof AuthApiError) {
        return {
          success: false,
          error: error.message,
        };
      }

      console.error('PIN login error:', error);
      return {
        success: false,
        error: 'An unexpected error occurred. Please try again.',
      };
    }
  };
}
