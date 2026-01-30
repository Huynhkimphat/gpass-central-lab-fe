'server only';

import { cookies } from 'next/headers';
import { cache } from 'react';

import { DUMMY_USER_TYPE_COOKIE_NAME, HEADER_ACCESS_TOKEN } from '@/lib/constants';
import { User } from '@/types/user';

import { logHttpRequest } from './logger.server';
import { toCamel } from './transform';

/**
 * Fetch current user from API
 * Cached with React cache for request deduplication
 */
export const fetchMe = cache(async (): Promise<User | null> => {
  // TODO: Replace with your actual API endpoint
  const url = process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL}/v1/user/me`
    : 'http://localhost:3000/api/user/me';

  const cookieStore = await cookies();
  const accessToken = cookieStore.get(HEADER_ACCESS_TOKEN)?.value || null;

  if (!accessToken) {
    return null;
  }

  const startTime = Date.now();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${accessToken}`,
  };

  try {
    const response = await fetch(url, {
      headers,
      next: { revalidate: 60, tags: ['user-me'] },
    });

    const duration = Date.now() - startTime;

    // Log HTTP request
    logHttpRequest('GET', url, response.status, duration, 'FetchMe');

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        return null;
      }

      throw new Error(
        `Failed to fetch user data: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    const user = toCamel(data?.data) as User;

    if (!user) {
      throw new Error('User data not found in response');
    }

    return user;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    return null;
  }
});

/**
 * Dummy users for development testing
 * User type is determined by login credentials (stored in cookie)
 */
type DummyUserType = 'super_admin' | 'admin';

const DUMMY_USERS: Record<DummyUserType, User> = {
  super_admin: {
    id: 'dummy-super-admin-id',
    email: 'super-admin@example.com',
    firstName: 'Super',
    lastName: 'Admin',
    name: 'Super Admin',
    avatar: '',
    role: 'super_admin',
    roleLabel: { en: 'Super Admin', th: 'ผู้ดูแลระบบ' },
    profile: {
      nickname: 'SA',
    },
  },
  admin: {
    id: 'dummy-admin-id',
    email: 'admin@example.com',
    firstName: 'Branch',
    lastName: 'Admin',
    name: 'Branch Admin (Bangkok)',
    avatar: '',
    role: 'admin',
    roleLabel: { en: 'Admin', th: 'ผู้ดูแล' },
    profile: {
      nickname: 'BA',
    },
  },
};

/**
 * Get dummy user for development based on login credentials
 * User type is stored in cookie during login
 * TODO: Remove this and use fetchMe in production
 */
export const getDummyUser = cache(async (): Promise<User> => {
  const cookieStore = await cookies();
  const userType = cookieStore.get(DUMMY_USER_TYPE_COOKIE_NAME)?.value as DummyUserType | undefined;

  // Default to admin if no user type cookie found
  return DUMMY_USERS[userType || 'admin'];
});
