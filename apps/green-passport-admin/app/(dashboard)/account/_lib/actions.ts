'use server';

import { revalidateTag } from 'next/cache';

import { ACCOUNT_LIST_CACHE_TAG } from './config';

/**
 * Revalidate account list cache
 * Triggers a fresh fetch and updates all cached pages using this data
 * expire: 10 seconds until stale data is revalidated
 */
export async function revalidateAccountList() {
  revalidateTag(ACCOUNT_LIST_CACHE_TAG, { expire: 10 });
}
