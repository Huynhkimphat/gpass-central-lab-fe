import { Card, CardContent } from '@/components/ui/card';

import { getApplicationList } from '../_lib/queries';
import {
  ApplicationApiRequestParam,
  ApplicationData,
  ApplicationStatus,
} from '../_lib/type';
import { ApplicationFiltersDefault } from './application-filters';
import ApplicationSummaryLayout from './application-summary-layout';
import { ApplicationTable } from './application-table';
import { TotalBranchChart } from './charts/branch';
import { TotalApplication } from './charts/total-application';
import { StatusChart, StatusChartData } from './charts/total-status';

interface ApplicationContentServerProps {
  apiParams: Partial<ApplicationApiRequestParam>;
}

/**
 * Aggregate branch counts from application data
 */
function getBranchCounts(data: ApplicationData[]) {
  const branchCounts = new Map<string, number>();
  for (const app of data) {
    const branch = app.labBranch;
    if (branch) {
      branchCounts.set(branch, (branchCounts.get(branch) || 0) + 1);
    }
  }
  return Array.from(branchCounts.entries())
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total);
}

/**
 * Aggregate status counts from application data
 */
function getStatusCounts(data: ApplicationData[]): StatusChartData[] {
  const statusCounts = new Map<ApplicationStatus, number>();

  Object.values(ApplicationStatus).forEach((status) => {
    statusCounts.set(status, 0);
  });

  for (const app of data) {
    const currentCount = statusCounts.get(app.status) || 0;
    statusCounts.set(app.status, currentCount + 1);
  }

  return Array.from(statusCounts.entries())
    .filter(([, count]) => count > 0)
    .map(([status, count]) => ({ status, count }));
}

/**
 * Server Component that fetches application data and renders summary + table
 * Single fetch for all components that share the same data
 */
export async function ApplicationContentServer({
  apiParams,
}: ApplicationContentServerProps) {
  const data = await getApplicationList(apiParams);

  return (
    <>
      <ApplicationSummaryLayout>
        <TotalApplication thisMonth={data.pagination?.total} lastMonth={0} />
        <StatusChart data={getStatusCounts(data.data ?? [])} />
        <TotalBranchChart data={getBranchCounts(data.data ?? [])} />
      </ApplicationSummaryLayout>

      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          <ApplicationFiltersDefault />

          <ApplicationTable
            data={data.data ?? []}
            total={data.pagination?.total ?? 0}
            page={data.pagination?.page ?? 1}
            pageSize={data.pagination?.pageSize ?? 20}
          />
        </CardContent>
      </Card>
    </>
  );
}

/**
 * Combined skeleton for summary + table
 */
export function ApplicationContentSkeleton() {
  return (
    <>
      {/* Summary Skeleton */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {[...Array(3)].map((_, i) => (
          <div key={i} className='rounded-xl border bg-card p-6'>
            <div className='space-y-3'>
              <div className='h-4 w-32 bg-muted animate-pulse rounded-xl' />
              <div className='h-3 w-48 bg-muted animate-pulse rounded-xl' />
              <div className='h-8 w-24 bg-muted animate-pulse rounded-xl' />
            </div>
          </div>
        ))}
      </div>

      {/* Card + Table Skeleton */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          {/* Filters Skeleton */}
          <div className='flex items-center gap-2'>
            <div className='h-9 w-64 bg-muted animate-pulse rounded-xl' />
            <div className='h-9 w-32 bg-muted animate-pulse rounded-xl' />
            <div className='h-9 w-32 bg-muted animate-pulse rounded-xl' />
          </div>

          {/* Table Skeleton */}
          <div className='space-y-4 flex-1'>
            <div className='h-10 w-full bg-muted animate-pulse rounded-xl' />
            <div className='space-y-2'>
              {[...Array(5)].map((_, i) => (
                <div key={i} className='h-12 w-full bg-muted rounded-xl animate-pulse' />
              ))}
            </div>
            <div className='flex justify-between'>
              <div className='h-8 w-32 bg-muted animate-pulse rounded-xl' />
              <div className='h-8 w-48 bg-muted animate-pulse rounded-xl' />
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
