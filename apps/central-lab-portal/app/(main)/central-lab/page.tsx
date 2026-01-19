import { Suspense } from 'react';

import { getCurrentUser } from '@/app/actions/auth';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getApplicationPortal } from '@/features/portal/actions/application';
import { TotalBranchChart } from '@/features/portal/components/charts/branch';
import { TotalApplication } from '@/features/portal/components/charts/total-application';
import { StatusChart } from '@/features/portal/components/charts/total-status';
import { PortalFilters } from '@/features/portal/components/portal-filters';
import PortalSummary from '@/features/portal/components/portal-summary';
import { PortalTable } from '@/features/portal/components/portal-table';
import { ApplicationData } from '@/features/portal/type';
import {
  getDefaultFromDate,
  getDefaultToDate,
  parseSearchParams,
  toApiParams,
} from '@/features/portal/utils';

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function ApplicationDataLoader(query: ReturnType<typeof parseSearchParams>) {
  const apiParams = toApiParams(query);

  const responseData = await getApplicationPortal(apiParams);
  return responseData;
}

function getBranchCounts(data: ApplicationData[]) {
  const branchCounts = new Map<string, number>();
  for (const app of data) {
    const branch = app.labBranch;
    branchCounts.set(branch, (branchCounts.get(branch) || 0) + 1);
  }
  return Array.from(branchCounts.entries()).map(([name, total]) => ({ name, total }));
}

export default async function CentralLabPage({ searchParams }: PageProps) {
  // Check authentication before fetching any data
  await getCurrentUser();

  const params = await searchParams;

  /**
   * For page that have init default params
   *
   * Only apply defaults if NO params exist at all (first visit)
   * Otherwise, use exactly what's in the URL
   */
  const isFirstVisit = Object.keys(params).length === 0;
  const finalParams = isFirstVisit
    ? { ...params, fromDate: getDefaultFromDate(), toDate: getDefaultToDate() }
    : params;
  // END

  const query = parseSearchParams(finalParams); // params

  // Fetch data from server action
  const applicationData = await ApplicationDataLoader(query);

  const branchData = getBranchCounts(applicationData.data);

  return (
    <div className='space-y-6'>
      <TopView totalApp={Number(applicationData.data.length)} branchData={branchData} />

      <Card>
        <CardContent className='space-y-4'>
          <PortalFilters />

          <Suspense fallback={<TableSkeleton />}>
            <PortalTable
              data={applicationData.data}
              query={query}
              total={applicationData.pagination.total}
              page={applicationData.pagination.page}
              pageSize={applicationData.pagination.pageSize}
            />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className='space-y-4'>
      <Skeleton className='h-10 w-full' />
      <Skeleton className='h-64 w-full' />
      <Skeleton className='h-10 w-full' />
    </div>
  );
}

function TopView({
  totalApp,
  branchData,
}: {
  totalApp: number;
  branchData: { name: string; total: number }[];
}) {
  return (
    <PortalSummary>
      <TotalApplication value={totalApp} />
      <StatusChart />
      <TotalBranchChart data={branchData} />
    </PortalSummary>
  );
}
