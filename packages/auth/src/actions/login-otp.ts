'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { AuthApiError, requestOtp, verifyOtp } from '../api';
import {
  ACCESS_TOKEN_COOKIE_NAME,
  DEFAULT_COOKIE_MAX_AGE,
  DEFAULT_LOGIN_REDIRECT,
  TOKEN_COOKIE_NAME,
} from '../constants';
import { otpRequestSchema, otpVerifySchema } from '../schemas';
import type { AuthConfig, OtpLoginState } from '../types';

/**
 * Create an OTP request server action (step 1: send OTP to email)
 */
export async function createOtpRequestAction(config: AuthConfig) {
  return async function otpRequestAction(
    _prevState: OtpLoginState | null,
    formData: FormData
  ): Promise<OtpLoginState> {
    try {
      const email = formData.get('email') as string;

      const validationResult = otpRequestSchema.safeParse({ email });

      if (!validationResult.success) {
        return {
          step: 'request',
          success: false,
          error: 'Validation failed',
          fieldErrors: validationResult.error.flatten().fieldErrors,
        };
      }

      const { email: validEmail } = validationResult.data;

      await requestOtp({ email: validEmail }, config);

      return {
        step: 'verify',
        success: true,
        email: validEmail,
      };
    } catch (error) {
      if (error instanceof AuthApiError) {
        return {
          step: 'request',
          success: false,
          error: error.message,
        };
      }

      console.error('OTP request error:', error);
      return {
        step: 'request',
        success: false,
        error: 'An unexpected error occurred. Please try again.',
      };
    }
  };
}

/**
 * Create an OTP verify server action (step 2: verify OTP + set cookies)
 */
export async function createOtpVerifyAction(config: AuthConfig) {
  return async function otpVerifyAction(
    _prevState: OtpLoginState | null,
    formData: FormData
  ): Promise<OtpLoginState> {
    try {
      const email = formData.get('email') as string;
      const otp = formData.get('otp') as string;

      const validationResult = otpVerifySchema.safeParse({ email, otp });

      if (!validationResult.success) {
        return {
          step: 'verify',
          success: false,
          email,
          error: 'Validation failed',
          fieldErrors: validationResult.error.flatten().fieldErrors,
        };
      }

      const { email: validEmail, otp: validOtp } = validationResult.data;

      const response = await verifyOtp({ email: validEmail, otp: validOtp }, config);

      // Set cookies (same pattern as login-email.ts)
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

      if (error instanceof AuthApiError) {
        return {
          step: 'verify',
          success: false,
          email: formData.get('email') as string,
          error: error.message,
        };
      }

      console.error('OTP verify error:', error);
      return {
        step: 'verify',
        success: false,
        email: formData.get('email') as string,
        error: 'An unexpected error occurred. Please try again.',
      };
    }
  };
}
