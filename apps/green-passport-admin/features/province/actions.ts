'use server';

import { revalidateTag } from 'next/cache';

import { PROVINCE_LIST_CACHE_TAG } from './config';

/**
 * Revalidate province list cache
 * Triggers a fresh fetch and updates all cached pages using this data
 * expire: 10 seconds until stale data is revalidated
 */
export async function revalidateProvinceList() {
  revalidateTag(PROVINCE_LIST_CACHE_TAG, { expire: 10 });
}
