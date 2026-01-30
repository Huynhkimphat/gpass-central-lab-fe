'use server';

import { revalidateTag } from 'next/cache';

import { APPLICATION_LIST_CACHE_TAG } from './config';

/**
 * Revalidate application list cache
 * Triggers a fresh fetch and updates all cached pages using this data
 * expire: 10 seconds until stale data is revalidated
 */
export async function revalidateApplicationList() {
  revalidateTag(APPLICATION_LIST_CACHE_TAG, { expire: 10 });
}
