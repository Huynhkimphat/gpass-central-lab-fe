'use server';

import { revalidateTag } from 'next/cache';

import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { APPLICATION_DETAIL_CACHE_TAG } from './config';

/**
 * Update application status to sample_received
 * @param applicationId - The application ID to update status for
 */
export async function receiveSample(applicationId: string) {
  const ctx = await getCookieContext();
  const url = apiCentralLab(`/applications/${applicationId}/receive`, 'v1');

  const response = await fetchApi(url, {
    method: 'PATCH',
    accessToken: ctx?.accessToken,
    logLabel: 'ReceiveSample',
  });

  if (!response) {
    throw new Error('Failed to update sample received status');
  }

  // Revalidate the application detail cache
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${applicationId}`, { expire: 0 });

  return response;
}
