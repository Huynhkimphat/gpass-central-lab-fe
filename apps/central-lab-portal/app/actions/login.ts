'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import {
  DUMMY_USER_TYPE_COOKIE_NAME,
  HEADER_ACCESS_TOKEN,
  TOKEN_COOKIE_NAME,
} from '@/lib/constants';
import { apiOryAuth } from '@/utils/api.config';

import { loginSchema } from '../auth/login/_lib/schema';
import { LoginResponse, LoginState } from '../auth/login/_lib/type';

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

    const url = apiOryAuth('/login/email', 'v1');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: validEmail,
        password: validPassword,
      }),
      credentials: 'include',
    });

    if (!response.ok) {
      return {
        success: false,
        error: 'Login failed. Please contact support if you believe this is an error.',
      };
    }

    const res = (await response.json()) as LoginResponse;
    const cookieStore = await cookies();
    cookieStore.set(TOKEN_COOKIE_NAME, res.data.session_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    cookieStore.set(HEADER_ACCESS_TOKEN, res.data.session_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });

    // super_admin
    // admin
    cookieStore.set(DUMMY_USER_TYPE_COOKIE_NAME, 'admin', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });

    redirect('/auth/callback?action=login');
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
