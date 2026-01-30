import { Route } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { getCurrentUserOrNull } from '@/app/actions/auth';

import {
  ApplicationContentServer,
  ApplicationContentSkeleton,
} from './_components/application-content-server';
import { ApplicationRefreshButton } from './_components/application-filters';
import { ApplicationPageProps } from './_lib/type';
import {
  getDefaultFromDate,
  getDefaultToDate,
  parseSearchParams,
  toApiParams,
} from './_lib/utils';

/**
 * Parse and validate search params with defaults
 */
async function getApiParams(searchParams: ApplicationPageProps['searchParams']) {
  const params = await searchParams;

  // Only apply defaults if NO params exist at all (first visit)
  const isFirstVisit = Object.keys(params).length === 0;
  const finalParams = isFirstVisit
    ? {
        ...params,
        page: '1',
        size: '20',
        fromDate: getDefaultFromDate(),
        toDate: getDefaultToDate(),
      }
    : params;

  const query = parseSearchParams(finalParams);
  const apiParams = toApiParams(query);

  const defaultUrl = `/application?page=${query.page}&size=${query.size}&fromDate=${query.fromDate}&toDate=${query.toDate}`;

  return { query, apiParams, defaultUrl };
}

export default async function ApplicationPage({ searchParams }: ApplicationPageProps) {
  const user = await getCurrentUserOrNull();

  const params = await searchParams;
  const { apiParams, defaultUrl } = await getApiParams(searchParams);

  // Redirect to apply defaults on first visit
  if (Object.keys(params).length === 0) {
    redirect(defaultUrl as Route);
  }

  return (
    <div className='flex flex-col h-full gap-4 overflow-hidden'>
      <div className='inline-flex items-center gap-4'>
        <h1 className='text-lg'>Good morning, {user?.firstName || 'Admin Users'}</h1>

        <div className='ml-auto'>
          <ApplicationRefreshButton />
        </div>
      </div>

      <Suspense fallback={<ApplicationContentSkeleton />}>
        <ApplicationContentServer apiParams={apiParams} />
      </Suspense>
    </div>
  );
}
