'use server';

import { cookies } from 'next/headers';
import { cache } from 'react';

import { getConfig } from './config';
import {
  HEADER_ACCESS_TOKEN,
  NEXT_LOCALE,
  PROFILE_ID_COOKIE_NAME,
  SELECTED_BRANCH_COOKIE_NAME,
  TOKEN_COOKIE_NAME,
} from './constants';
import { Locale } from './locale.server';

/**
 * Locale
 */
export const getLocale = cache(async function (): Promise<Locale> {
  const cookieStore = await cookies();
  const locale = (cookieStore.get(NEXT_LOCALE)?.value || 'th') as Locale;
  return locale;
});

export async function setLocale(locale: Locale) {
  const { appEnv } = await getConfig();
  const cookieStore = await cookies();
  cookieStore.set(NEXT_LOCALE, locale, {
    httpOnly: true,
    secure: appEnv === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365, // 1 year
    path: '/',
  });
}

/**
 * Profile ID
 * @returns
 */
export async function getProfileId(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(PROFILE_ID_COOKIE_NAME)?.value || null;
}

export async function setProfileId(profileId: string) {
  const { appEnv } = await getConfig();
  const cookieStore = await cookies();
  cookieStore.set(PROFILE_ID_COOKIE_NAME, profileId, {
    httpOnly: true,
    secure: appEnv === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

/**
 * For LOCAL_DEV only: Set authentication token in cookie to pass check in server-side
 * @param token bearer token
 */
export async function setCredential(token: string) {
  const { isLocalDev, appEnv } = await getConfig();
  const cookieStore = await cookies();
  if (isLocalDev) {
    cookieStore.set(TOKEN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: appEnv === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });
  }

  // This is force server api using header authorization in server to server.
  cookieStore.set(HEADER_ACCESS_TOKEN, token, {
    httpOnly: true,
    secure: appEnv === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

/**
 * Selected Branch
 * Used by super admin to select which branch to view
 */
export const getSelectedBranch = cache(async function (): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SELECTED_BRANCH_COOKIE_NAME)?.value || null;
});

export async function setSelectedBranch(branch: string | null) {
  const { appEnv } = await getConfig();
  const cookieStore = await cookies();
  if (branch === null) {
    cookieStore.delete(SELECTED_BRANCH_COOKIE_NAME);
  } else {
    cookieStore.set(SELECTED_BRANCH_COOKIE_NAME, branch, {
      httpOnly: true,
      secure: appEnv === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });
  }
}
