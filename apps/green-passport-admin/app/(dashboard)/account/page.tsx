import { Route } from 'next';
import { redirect } from 'next/navigation';
import { RedirectType } from 'next/navigation';
import { Suspense } from 'react';

import {
  AccountContentServer,
  AccountContentSkeleton,
} from './_components/account-content-server';
import AccountHeader from './_components/account-header';
import { AccountHeaderSkeleton } from './_components/account-header-skeleton';
import { AccountPageProps } from './_lib/type';
import {
  getDefaultFromDate,
  getDefaultToDate,
  parseSearchParams,
  toApiParams,
} from './_lib/utils';

/**
 * Parse and validate search params with defaults
 */
async function getApiParams(searchParams: AccountPageProps['searchParams']) {
  const params = await searchParams;

  // Only apply defaults if NO params exist at all (first visit)
  const isFirstVisit = Object.keys(params).length === 0;
  const finalParams = isFirstVisit
    ? {
      ...params,
      page: '1',
      limit: '20',
      createFrom: getDefaultFromDate(),
      createTo: getDefaultToDate(),
    }
    : params;

  const query = parseSearchParams(finalParams);
  const apiParams = toApiParams(query);

  const defaultUrl = `/account?page=${query.page}&limit=${query.limit}&createFrom=${query.createFrom}&createTo=${query.createTo}`;


  // const defaultUrl = `/application?page=${query.page}&size=${query.size}&fromDate=${query.fromDate}&toDate=${query.toDate}`;

  return { query, apiParams, defaultUrl };
}

export default async function AccountPage({ searchParams }: AccountPageProps) {
  const params = await searchParams;
  const { apiParams, defaultUrl } = await getApiParams(searchParams);

  // Redirect to apply defaults on first visit
  if (Object.keys(params).length === 0) {
    redirect(defaultUrl as Route);
  }

  return (
    <div className='flex flex-col h-full gap-4 overflow-hidden'>
      <Suspense fallback={<AccountHeaderSkeleton />}>
        <AccountHeader />
      </Suspense>

      <Suspense fallback={<AccountContentSkeleton />}>
        <AccountContentServer apiParams={apiParams} />
      </Suspense>
    </div>
  );
}
