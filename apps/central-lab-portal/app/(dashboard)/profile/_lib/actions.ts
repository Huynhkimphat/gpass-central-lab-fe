'use server';

import { revalidateTag } from 'next/cache';

import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { MY_PROFILE_CACHE_TAG } from './config';
import { type EditMyProfileFormData, editMyProfileSchema } from './schema';

export async function updateMyProfile(
  userId: string,
  _prevState: unknown,
  formData: FormData
): Promise<{
  success: boolean;
  message: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}> {
  try {
    const rawData: EditMyProfileFormData = {
      displayName: formData.get('displayName') as string,
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      phoneNumber: formData.get('phoneNumber') as string,
      avatarUrl: formData.get('avatarUrl') as string,
    };

    const result = editMyProfileSchema.safeParse(rawData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        if (issue.path[0]) {
          fieldErrors[issue.path[0] as string] = issue.message;
        }
      }
      return {
        success: false,
        message: '',
        error: 'Validation failed',
        fieldErrors,
      };
    }

    const ctx = await getCookieContext();
    const url = apiCentralLab(`/users/${userId}`, 'v1');

    const response = await fetchApi(url, {
      ...ctx,
      method: 'PATCH',
      body: JSON.stringify(result.data),
      logLabel: 'UpdateMyProfile',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to update profile',
      };
    }

    revalidateTag(MY_PROFILE_CACHE_TAG, { expire: 0 });

    return {
      success: true,
      message: 'Profile updated successfully',
    };
  } catch (error: any) {
    console.error('Failed to update profile:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to update profile',
    };
  }
}
