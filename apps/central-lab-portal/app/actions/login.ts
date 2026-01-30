'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { DUMMY_USER_TYPE_COOKIE_NAME, TOKEN_COOKIE_NAME } from '@/lib/constants';

import { loginSchema } from '../auth/login/_lib/schema';
import { LoginState } from '../auth/login/_lib/type';

/**
 * Dummy login credentials for development testing
 * - Super Admin: super-admin@example.com / password
 * - Branch Admin: admin@example.com / password
 */
const DUMMY_CREDENTIALS = {
  super_admin: { email: 'super-admin@example.com', password: 'password' },
  admin: { email: 'admin@example.com', password: 'password' },
} as const;

export async function loginAction(
  _prevState: LoginState | null,
  formData: FormData
): Promise<LoginState> {
  try {
    // Extract form data
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // Validate with Zod
    const validationResult = loginSchema.safeParse({ email, password });

    if (!validationResult.success) {
      return {
        success: false,
        error: 'Validation failed',
        fieldErrors: validationResult.error.flatten().fieldErrors,
      };
    }

    const { email: validEmail, password: validPassword } = validationResult.data;

    // Dummy login for testing - check credentials and set user type
    const cookieStore = await cookies();

    // Check Super Admin credentials
    if (
      validEmail === DUMMY_CREDENTIALS.super_admin.email &&
      validPassword === DUMMY_CREDENTIALS.super_admin.password
    ) {
      cookieStore.set(TOKEN_COOKIE_NAME, 'dummy-token-super-admin', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });
      cookieStore.set(DUMMY_USER_TYPE_COOKIE_NAME, 'super_admin', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });

      redirect('/auth/callback?action=login&is_super_admin=1');
    }

    // Check Branch Admin credentials
    if (
      validEmail === DUMMY_CREDENTIALS.admin.email &&
      validPassword === DUMMY_CREDENTIALS.admin.password
    ) {
      cookieStore.set(TOKEN_COOKIE_NAME, 'dummy-token-admin', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });
      cookieStore.set(DUMMY_USER_TYPE_COOKIE_NAME, 'admin', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });

      redirect('/auth/callback?action=login');
    }
    // END dummy

    // TODO: Replace with real API call
    // const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    // const response = await fetch(`${baseUrl}/api/auth/login`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     email: validEmail,
    //     password: validPassword,
    //   }),
    //   credentials: 'include',
    // });

    // const data = await response.json();

    // if (!response.ok) {
    //   return {
    //     success: false,
    //     error: data.error || 'Login failed. Please check your credentials.',
    //   };
    // }

    return {
      success: false,
      error:
        'Invalid credentials. Use super-admin@example.com or admin@example.com with password: password',
    };
  } catch (error) {
    // Re-throw redirect errors - they're intentional, not actual errors
    if (
      error &&
      typeof error === 'object' &&
      'digest' in error &&
      typeof error.digest === 'string' &&
      error.digest.startsWith('NEXT_REDIRECT')
    ) {
      throw error;
    }

    console.error('Login action error:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
