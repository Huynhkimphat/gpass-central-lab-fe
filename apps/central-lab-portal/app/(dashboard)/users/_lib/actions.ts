'use server';

import { revalidateTag } from 'next/cache';

import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import {
  USER_DETAIL_CACHE_TAG,
  USER_LIST_CACHE_TAG,
  USER_STATS_CACHE_TAG,
} from './config';
import { type EditProfileFormData, editProfileSchema } from './schema';
import { InviteUserPayload, InviteUserResponse } from './type';

/**
 * Invite a new user
 * Server action for form submission
 */
export async function inviteUser(
  prevState: any,
  formData: FormData
): Promise<{ success: boolean; message: string; error?: string }> {
  try {
    const payload: InviteUserPayload = {
      email: formData.get('email') as string,
      // firstName: formData.get('firstName') as string,
      // lastName: formData.get('lastName') as string,
      role: formData.get('role') as string,
      // department: formData.get('department') as string,
      // labBranch: formData.get('labBranch') as string,
      phoneNumber: formData.get('phoneNumber') as string,
      // permissions: formData.get('permissions')
      //   ? JSON.parse(formData.get('permissions') as string)
      //   : [],
    };

    const url = apiCentralLab('/users/invite', 'v1');

    const response = await fetchApi<InviteUserResponse>(url, {
      method: 'POST',
      body: JSON.stringify(payload),
      logLabel: 'InviteUser',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to invite user',
      };
    }

    // Revalidate user list cache
    await revalidateUserList();

    return {
      success: true,
      message: response.message || 'User invited successfully',
    };
  } catch (error: any) {
    console.error('Failed to invite user:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to invite user',
    };
  }
}

/**
 * Update user status
 */
export async function updateUserStatus(
  userId: string,
  status: string
): Promise<{ success: boolean; message: string; error?: string }> {
  try {
    const url = apiCentralLab(`/users/${userId}/status`, 'v1');

    const response = await fetchApi(url, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
      logLabel: 'UpdateUserStatus',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to update user status',
      };
    }

    // Revalidate caches
    await revalidateUserList();
    revalidateTag(`${USER_DETAIL_CACHE_TAG}-${userId}`, { expire: 0 });

    return {
      success: true,
      message: 'User status updated successfully',
    };
  } catch (error: any) {
    console.error('Failed to update user status:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to update user status',
    };
  }
}

/**
 * Revalidate user list cache
 */
export async function revalidateUserList() {
  revalidateTag(USER_LIST_CACHE_TAG, { expire: 10 });
  revalidateTag(USER_STATS_CACHE_TAG, { expire: 10 });
}

/**
 * Revalidate user detail cache
 */
export async function revalidateUserDetail(userId: string) {
  revalidateTag(`${USER_DETAIL_CACHE_TAG}-${userId}`, { expire: 0 });
}

/**
 * Update user profile
 * Server action for form submission
 */
export async function updateUserProfile(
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
    // Parse form data
    const rawData: EditProfileFormData = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      phoneNumber: formData.get('phoneNumber') as string,
      department: formData.get('department') as string,
      position: formData.get('position') as string,
      labBranch: formData.get('labBranch') as string,
    };

    // Validate with Zod
    const result = editProfileSchema.safeParse(rawData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      const issues = result.error.issues;
      for (const issue of issues) {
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

    const url = apiCentralLab(`/users/${userId}`, 'v1');

    const response = await fetchApi(url, {
      method: 'PATCH',
      body: JSON.stringify(result.data),
      logLabel: 'UpdateUserProfile',
    });

    if (!response) {
      return {
        success: false,
        message: '',
        error: 'Failed to update profile',
      };
    }

    // Revalidate caches
    await revalidateUserList();
    revalidateTag(`${USER_DETAIL_CACHE_TAG}-${userId}`, { expire: 0 });

    return {
      success: true,
      message: 'Profile updated successfully',
    };
  } catch (error: any) {
    console.error('Failed to update user profile:', error);
    return {
      success: false,
      message: '',
      error: error.message || 'Failed to update profile',
    };
  }
}
