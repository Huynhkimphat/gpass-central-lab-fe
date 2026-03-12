'use server';

import { revalidateTag } from 'next/cache';

import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { APPLICATION_DETAIL_CACHE_TAG } from './config';

/**
 * Update application status to processing (sample received)
 * @param applicationId - The application ID to update status for
 */
export async function receiveSample(applicationId: string) {
  const ctx = await getCookieContext();
  const url = apiCentralLab(`/applications/${applicationId}`, 'v1');
  const response = await fetchApi(url, {
    method: 'PATCH',
    accessToken: ctx?.accessToken,
    logLabel: 'ReceiveSample',
    body: {
      status: ApplicationStatus.SAMPLE_RECEIVED,
    },
  });

  if (!response) {
    throw new Error('Failed to update sample received status');
  }

  // Revalidate the application detail cache
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${applicationId}`, { expire: 0 });

  return response;
}
