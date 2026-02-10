'use server';

import { redirect } from 'next/navigation';

import { getConfig } from '@/lib/config';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { type OnboardingFormData, onboardingFormSchema } from './schema';
import type { OnboardingPayload, OnboardingResponse, OnboardingTokenData } from './type';

/**
 * Validate onboarding token
 * Returns invitation details if token is valid
 */
export async function validateOnboardingToken(
  token: string
): Promise<{ success: boolean; data?: OnboardingTokenData; error?: string }> {
  const config = await getConfig();
  // DEV: Return dummy data since API doesn't exist yet
  if (config.appEnv === 'development' && token === '123') {
    const dummyData: OnboardingTokenData = {
      email: 'invited.user@example.com',
      role: 'LAB_TECHNICIAN',
      invitedBy: 'admin@centrallab.com',
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
      isValid: true,
    };
    console.log(
      '[DEV] ValidateOnboardingToken dummy response:',
      JSON.stringify(dummyData, null, 2)
    );
    return {
      success: true,
      data: dummyData,
    };
  } else if (token !== '123') {
    return {
      success: false,
      error: 'Invalid or expired invitation token',
    };
  }

  const ctx = await getCookieContext();

  try {
    const url = apiCentralLab(`/users/onboarding/validate/${token}`, 'v1');

    const response = await fetchApi<{ data: OnboardingTokenData }>(url, {
      method: 'GET',
      accessToken: ctx.accessToken,
      logLabel: 'ValidateOnboardingToken',
    });

    if (!response?.data) {
      return {
        success: false,
        error: 'Invalid or expired invitation token',
      };
    }

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    console.error('Failed to validate onboarding token:', error);
    return {
      success: false,
      error: error.message || 'Failed to validate invitation',
    };
  }
}

/**
 * Complete user onboarding
 * Server action for form submission
 */
export async function completeOnboarding(
  token: string,
  prevState: any,
  formData: FormData
): Promise<{
  success: boolean;
  message: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}> {
  try {
    // Parse form data
    const rawData: OnboardingFormData = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      password: formData.get('password') as string,
      confirmPassword: formData.get('confirmPassword') as string,
      phoneNumber: (formData.get('phoneNumber') as string) || undefined,
      department: (formData.get('department') as string) || undefined,
      position: (formData.get('position') as string) || undefined,
      labBranch: (formData.get('labBranch') as string) || undefined,
    };

    // Validate with Zod
    const validationResult = onboardingFormSchema.safeParse(rawData);

    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      validationResult.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });

      return {
        success: false,
        message: '',
        error: 'Please fix the errors below',
        fieldErrors,
      };
    }

    const payload: OnboardingPayload = {
      token,
      firstName: validationResult.data.firstName,
      lastName: validationResult.data.lastName,
      password: validationResult.data.password,
      phoneNumber: validationResult.data.phoneNumber,
      department: validationResult.data.department,
      position: validationResult.data.position,
      labBranch: validationResult.data.labBranch,
    };

    const config = await getConfig();
    // DEV: Skip API call and simulate success since API doesn't exist yet
    if (config.appEnv === 'development' && token === '123') {
      console.log(
        '[DEV] CompleteOnboarding dummy payload:',
        JSON.stringify(payload, null, 2)
      );
      console.log('[DEV] Simulating successful onboarding completion');
      redirect('/auth/login?onboarding=success');
    }

    const url = apiCentralLab('/users/onboarding/complete', 'v1');

    const response = await fetchApi<OnboardingResponse>(url, {
      method: 'POST',
      body: JSON.stringify(payload),
      logLabel: 'CompleteOnboarding',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to complete onboarding',
      };
    }

    // Redirect to login on success
    redirect('/auth/login?onboarding=success');
  } catch (error: any) {
    // Handle redirect (redirect throws an error in Next.js)
    if (error?.digest?.startsWith('NEXT_REDIRECT')) {
      throw error;
    }

    console.error('Failed to complete onboarding:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to complete onboarding',
    };
  }
}
