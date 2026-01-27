import { Route } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { getApplicationList } from '@/app/actions/application';
import { Card, CardContent } from '@/components/ui/card';

import {
  ApplicationFiltersDefault,
  ApplicationRefreshButton,
} from './_components/application-filters';
import {
  BranchChartSkeleton,
  StatusChartSkeleton,
  TableSkeleton,
  TotalApplicationSkeleton,
} from './_components/application-skeletons';
import ApplicationSummaryLayout from './_components/application-summary-layout';
import { ApplicationTable } from './_components/application-table';
import { TotalBranchChart } from './_components/charts/branch';
import { TotalApplication } from './_components/charts/total-application';
import { StatusChart, StatusChartData } from './_components/charts/total-status';
import { ApplicationData, ApplicationPageProps, ApplicationStatus } from './_lib/type';
import {
  getDefaultFromDate,
  getDefaultToDate,
  parseSearchParams,
  toApiParams,
} from './_lib/utils';

/**
 * Aggregate branch counts from application data
 * Groups applications by labBranch and counts occurrences
 */
function getBranchCounts(data: ApplicationData[]) {
  const branchCounts = new Map<string, number>();
  for (const app of data) {
    const branch = app.labBranch;
    if (branch) {
      branchCounts.set(branch, (branchCounts.get(branch) || 0) + 1);
    }
  }
  // Sort by total descending
  return Array.from(branchCounts.entries())
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total);
}

/**
 * Aggregate status counts from application data
 * Groups applications by status and counts occurrences
 */
function getStatusCounts(data: ApplicationData[]): StatusChartData[] {
  const statusCounts = new Map<ApplicationStatus, number>();

  // Initialize all statuses with 0
  Object.values(ApplicationStatus).forEach((status) => {
    statusCounts.set(status, 0);
  });

  // Count occurrences
  for (const app of data) {
    const currentCount = statusCounts.get(app.status) || 0;
    statusCounts.set(app.status, currentCount + 1);
  }

  // Convert to array, filter out zero counts for cleaner chart
  return Array.from(statusCounts.entries())
    .filter(([, count]) => count > 0)
    .map(([status, count]) => ({ status, count }));
}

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
  // Redirect to apply defaults on first visit
  const params = await searchParams;
  const { apiParams, defaultUrl } = await getApiParams(searchParams);
  const data = await getApplicationList(apiParams);

  if (Object.keys(params).length === 0) {
    redirect(defaultUrl as Route);
  }

  return (
    <div className='flex flex-col h-full gap-4 overflow-hidden'>
      <div className='inline-flex items-center gap-4'>
        <h1 className='text-lg'>Good morning, Admin Users</h1>

        <div className='ml-auto'>
          <ApplicationRefreshButton />
        </div>
      </div>
      <ApplicationSummaryLayout>
        <Suspense fallback={<TotalApplicationSkeleton />}>
          <TotalApplication thisMonth={data.pagination?.total} lastMonth={0} />
        </Suspense>

        <Suspense fallback={<StatusChartSkeleton />}>
          <StatusChart data={getStatusCounts(data.data ?? [])} />
        </Suspense>

        <Suspense fallback={<BranchChartSkeleton />}>
          <TotalBranchChart data={getBranchCounts(data.data ?? [])} />
        </Suspense>
      </ApplicationSummaryLayout>

      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          <ApplicationFiltersDefault />

          <Suspense fallback={<TableSkeleton />}>
            <ApplicationTable
              data={data.data ?? []}
              total={data.pagination?.total}
              page={data.pagination?.page}
              pageSize={data.pagination?.pageSize}
            />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
