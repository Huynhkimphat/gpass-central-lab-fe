'use server';

import { Route } from 'next';
import { revalidatePath, revalidateTag } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { getConfig } from '@/lib/config';
import { SELECTED_BRANCH_COOKIE_NAME } from '@/lib/constants';

import {
  BRANCH_DATA_CACHE_TAG,
  BRANCH_FILTERS_CACHE_TAG,
  BRANCH_METRICS_CACHE_TAG,
  BRANCH_OVERVIEW_CACHE_TAG,
} from './config';
import { BranchFilterParams, BranchValue } from './type';

/**
 * Change selected branch and revalidate relevant caches
 */
export async function changeBranch(branch: BranchValue) {
  const cookieStore = await cookies();
  const { appEnv } = await getConfig();

  if (branch === 'all') {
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

  // Revalidate all branch-dependent data
  revalidateTag(BRANCH_DATA_CACHE_TAG, { expire: 0 });
  revalidatePath('/branch-details');
  revalidatePath('/overview');

  // Redirect to appropriate page based on branch selection
  if (branch === 'all') {
    redirect('/overview' as Route);
  } else {
    redirect(`/branch-details/${branch}` as Route);
  }
}

/**
 * Revalidate branch overview data
 */
export async function revalidateBranchOverview() {
  revalidateTag(BRANCH_OVERVIEW_CACHE_TAG, { expire: 10 });
}

/**
 * Apply branch filters and revalidate caches
 */
export async function applyBranchFilters(filters: BranchFilterParams) {
  // Revalidate filtered data caches
  revalidateTag(BRANCH_FILTERS_CACHE_TAG, { expire: 0 });
  revalidateTag(BRANCH_METRICS_CACHE_TAG, { expire: 0 });
  revalidatePath('/overview');
  revalidatePath('/branch-details');
  revalidatePath('/admin-overview');
}

/**
 * Clear branch filters
 */
export async function clearBranchFilters() {
  revalidateTag(BRANCH_FILTERS_CACHE_TAG, { expire: 0 });
  revalidateTag(BRANCH_METRICS_CACHE_TAG, { expire: 0 });
  revalidatePath('/overview');
  revalidatePath('/branch-details');
  revalidatePath('/admin-overview');
}
