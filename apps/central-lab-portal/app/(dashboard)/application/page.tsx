import { Suspense } from 'react';

import { Card, CardContent } from '@/components/ui/card';
import { TotalBranchChart } from '@/features/application/_components/charts/branch';
import { TotalApplication } from '@/features/application/_components/charts/total-application';
import {
  StatusChart,
  type StatusChartData,
} from '@/features/application/_components/charts/total-status';
import { PortalFiltersDefault } from '@/features/application/_components/portal-filters';
import PortalSummary from '@/features/application/_components/portal-summary';
import { PortalTable } from '@/features/application/_components/portal-table';
import { getApplicationPortal } from '@/features/application/actions/application';
import {
  ApplicationData,
  ApplicationPageProps,
  ApplicationStatus,
} from '@/features/application/type';
import {
  getDefaultFromDate,
  getDefaultToDate,
  parseSearchParams,
  toApiParams,
} from '@/features/application/utils';

import {
  BranchChartSkeleton,
  StatusChartSkeleton,
  TableSkeleton,
  TotalApplicationSkeleton,
} from '../../../features/application/_components/application-skeletons';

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
      <PortalSummary>
        <Suspense fallback={<TotalApplicationSkeleton />}>
          <TotalApplicationAsync searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<StatusChartSkeleton />}>
          <StatusChartAsync searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<BranchChartSkeleton />}>
          <BranchChartAsync searchParams={searchParams} />
        </Suspense>
      </PortalSummary>

      {/* Table Section */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          <PortalFiltersDefault />

          <Suspense fallback={<TableSkeleton />}>
            <PortalTableAsync searchParams={searchParams} />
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
  const data = await getApplicationPortal(apiParams);
  return <TotalApplication thisMonth={data.pagination?.total} lastMonth={0} />;
}

/**
 * Async component that fetches and displays status distribution chart
 */
async function StatusChartAsync({ searchParams }: AsyncComponentProps) {
  const { apiParams } = await getApiParams(searchParams);
  const data = await getApplicationPortal(apiParams);
  const statusData = getStatusCounts(data.data ?? []);
  return <StatusChart data={statusData} />;
}

/**
 * Async component that fetches and displays branch chart
 */
async function BranchChartAsync({ searchParams }: AsyncComponentProps) {
  const { apiParams } = await getApiParams(searchParams);
  const data = await getApplicationPortal(apiParams);
  const branchData = getBranchCounts(data.data ?? []);
  return <TotalBranchChart data={branchData} />;
}

/**
 * Async component that fetches and displays the portal table
 */
async function PortalTableAsync({ searchParams }: AsyncComponentProps) {
  const { query, apiParams } = await getApiParams(searchParams);
  const data = await getApplicationPortal(apiParams);

  return (
    <PortalTable
      data={data.data ?? []}
      query={query}
      total={data.pagination?.total}
      page={data.pagination?.page}
      pageSize={data.pagination?.pageSize}
    />
  );
}
