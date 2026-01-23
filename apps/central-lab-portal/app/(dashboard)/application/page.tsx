import { Suspense } from 'react';

import { getApplicationList } from '@/app/actions/application';
import { Card, CardContent } from '@/components/ui/card';

import { ApplicationFiltersDefault } from './_components/application-filters';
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
 * Application page - returns synchronous shell immediately
 * All async data fetching happens inside Suspense boundaries
 */
export default function ApplicationPage({ searchParams }: ApplicationPageProps) {
  return (
    <div className='flex flex-col gap-4 h-full overflow-hidden'>
      {/* Summary Charts - Each with independent Suspense boundary */}
      <ApplicationSummaryLayout>
        <Suspense fallback={<TotalApplicationSkeleton />}>
          <TotalApplicationAsync searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<StatusChartSkeleton />}>
          <StatusChartAsync searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<BranchChartSkeleton />}>
          <BranchChartAsync searchParams={searchParams} />
        </Suspense>
      </ApplicationSummaryLayout>

      {/* Table Section */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          <ApplicationFiltersDefault />

          <Suspense fallback={<TableSkeleton />}>
            <ApplicationTableAsync searchParams={searchParams} />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}

type AsyncComponentProps = {
  searchParams: ApplicationPageProps['searchParams'];
};

/**
 * Helper to parse search params and convert to API params
 */
async function getApiParams(searchParams: ApplicationPageProps['searchParams']) {
  const params = await searchParams;

  // Only apply defaults if NO params exist at all (first visit)
  const isFirstVisit = Object.keys(params).length === 0;
  const finalParams = isFirstVisit
    ? { ...params, fromDate: getDefaultFromDate(), toDate: getDefaultToDate() }
    : params;

  const query = parseSearchParams(finalParams);
  const apiParams = toApiParams(query);

  return { query, apiParams };
}

/**
 * Async component that fetches and displays total application count
 */
async function TotalApplicationAsync({ searchParams }: AsyncComponentProps) {
  const { apiParams } = await getApiParams(searchParams);
  const data = await getApplicationList(apiParams);
  return <TotalApplication thisMonth={data.pagination?.total} lastMonth={0} />;
}

/**
 * Async component that fetches and displays status distribution chart
 */
async function StatusChartAsync({ searchParams }: AsyncComponentProps) {
  const { apiParams } = await getApiParams(searchParams);
  const data = await getApplicationList(apiParams);
  const statusData = getStatusCounts(data.data ?? []);
  return <StatusChart data={statusData} />;
}

/**
 * Async component that fetches and displays branch chart
 */
async function BranchChartAsync({ searchParams }: AsyncComponentProps) {
  const { apiParams } = await getApiParams(searchParams);
  const data = await getApplicationList(apiParams);
  const branchData = getBranchCounts(data.data ?? []);
  return <TotalBranchChart data={branchData} />;
}

/**
 * Async component that fetches and displays the Application table
 */
async function ApplicationTableAsync({ searchParams }: AsyncComponentProps) {
  const { query, apiParams } = await getApiParams(searchParams);
  const data = await getApplicationList(apiParams);

  return (
    <ApplicationTable
      data={data.data ?? []}
      query={query}
      total={data.pagination?.total}
      page={data.pagination?.page}
      pageSize={data.pagination?.pageSize}
    />
  );
}
