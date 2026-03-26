import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { ApplicationDetailResponse } from '@/app/(form)/application/new/_lib/type';
import { getConfig } from '@/lib/config';
import { toCamel } from '@/utils/transform';

/**
 * Get public application details by ID
 */
export async function getPublicApplicationById(id: string) {
  return getPublicApplicationDetailByIdCached(id);
}

async function getPublicApplicationDetailByIdCached(id: string) {
  'use cache';
  cacheLife('minutes');

  const { apiUrl } = await getConfig();
  const url = `${apiUrl}/v1/p/applications/${id}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    next: {
      tags: [`public-application-detail-${id}`],
    },
  });

  if (!response.ok) {
    if (response.status === 404 || response.status === 400) {
      return null;
    }
    console.log('rs response not found', response);
    throw new Error(`Failed to fetch application details: ${response.statusText}`);
  }

  const result = await response.json();
  return toCamel(result) as ApplicationDetailResponse;
}
