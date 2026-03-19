import { Route } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import {
  ReportContentServer,
  ReportContentSkeleton,
} from './_components/report-content-server';
import { ReportFilters } from './_components/report-filters';
import ReportHeader from './_components/report-header';
import { ReportPageProps } from './_lib/type';
import {
  getDefaultFromDate,
  getDefaultToDate,
  parseSearchParams,
  toApiParams,
} from './_lib/utils';

async function getApiParams(searchParams: ReportPageProps['searchParams']) {
  const params = await searchParams;
  const isFirstVisit = Object.keys(params).length === 0;

  const finalParams = isFirstVisit
    ? { fromDate: getDefaultFromDate(), toDate: getDefaultToDate(), page: '1', size: '10' }
    : params;

  const query = parseSearchParams(finalParams);
  const apiParams = toApiParams(query);
  const defaultUrl = `/report?page=${query.page}&size=${query.size}&fromDate=${query.fromDate}&toDate=${query.toDate}`;

  return { query, apiParams, defaultUrl };
}

export default async function ReportPage({ searchParams }: ReportPageProps) {
  const params = await searchParams;
  const { query, apiParams, defaultUrl } = await getApiParams(searchParams);

  if (Object.keys(params).length === 0) {
    redirect(defaultUrl as Route);
  }

  return (
    <div className='flex flex-col h-full gap-4'>
      <ReportHeader />

      <ReportFilters />

      <Suspense fallback={<ReportContentSkeleton />}>
        <ReportContentServer apiParams={apiParams} query={query} />
      </Suspense>
    </div>
  );
}
