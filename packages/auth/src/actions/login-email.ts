'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { AuthApiError, loginWithEmail } from '../api';
import {
  ACCESS_TOKEN_COOKIE_NAME,
  DEFAULT_COOKIE_MAX_AGE,
  DEFAULT_LOGIN_REDIRECT,
  TOKEN_COOKIE_NAME,
} from '../constants';
import { emailLoginSchema } from '../schemas';
import type { AuthConfig, EmailLoginState } from '../types';

/**
 * Create an email login server action with custom configuration
 *
 * @example
 * ```ts
 * // In your app's actions file
 * import { createEmailLoginAction } from '@dt/auth/actions/login-email';
 *
 * export const loginAction = createEmailLoginAction({
 *   authUrl: process.env.AUTH_URL!,
 *   loginRedirectUrl: '/dashboard',
 * });
 * ```
 */
export async function createEmailLoginAction(config: AuthConfig) {
  return async function emailLoginAction(
    _prevState: EmailLoginState | null,
    formData: FormData
  ): Promise<EmailLoginState> {
    try {
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;

      // Validate with Zod
      const validationResult = emailLoginSchema.safeParse({ email, password });

      if (!validationResult.success) {
        return {
          success: false,
          error: 'Validation failed',
          fieldErrors: validationResult.error.flatten().fieldErrors,
        };
      }

      const { email: validEmail, password: validPassword } = validationResult.data;

      // Call Ory auth API
      const response = await loginWithEmail(
        { email: validEmail, password: validPassword },
        config
      );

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

      console.error('Email login error:', error);
      return {
        success: false,
        error: 'An unexpected error occurred. Please try again.',
      };
    }
  };
}
