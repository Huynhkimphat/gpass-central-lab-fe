import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import {
  IconBuilding,
  IconCheck,
  IconClock,
  IconCurrencyDollar,
  IconUsers,
} from '@tabler/icons-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { BranchApplicationsChart } from '@/features/branch/components/branch-details-analytics/branch-applications-chart';
import { ProcessingTimeChart } from '@/features/branch/components/branch-details-analytics/processing-time-chart';
import { RevenueChart } from '@/features/branch/components/branch-details-analytics/revenue-chart';
import { StaffWorkloadChart } from '@/features/branch/components/branch-details-analytics/staff-workload-chart';
import { DateRangeFilter } from '@/features/branch/components/shared/date-range-filter';
import { StatusDistributionChart } from '@/features/branch/components/shared/status-distribution-chart';
import { getBranchLabel } from '@/features/branch/config';
import {
  getAdminAssignedBranch,
  getBranchDetailsEnhanced,
} from '@/features/branch/queries';
import { BranchFilterParams } from '@/features/branch/type';
import { isSuperAdmin } from '@/lib/auth-utils';
import { getCurrentUserOrNull } from '@/utils/api.server';

type PageProps = {
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
};

export default async function AdminOverviewPage({ searchParams }: PageProps) {
  const user = await getCurrentUserOrNull();

  // Redirect super admin to main overview
  if (isSuperAdmin(user)) {
    redirect('/overview');
  }

  // Get assigned branch for admin
  const assignedBranch = await getAdminAssignedBranch();
  const branchLabel = getBranchLabel(assignedBranch, 'en');

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-start justify-between'>
        <div>
          <div className='flex items-center gap-2'>
            <IconBuilding className='size-6 text-primary' />
            <h1 className='text-2xl font-semibold'>{branchLabel} Overview</h1>
          </div>
          <p className='text-muted-foreground'>
            Branch performance metrics and analytics
          </p>
        </div>
        <DateRangeFilter />
      </div>

      <Suspense fallback={<MetricsCardsSkeleton />}>
        <MetricsCardsServer branch={assignedBranch} searchParams={searchParams} />
      </Suspense>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <Suspense fallback={<Skeleton className='h-[350px]' />}>
          <ApplicationsTrendServer branch={assignedBranch} searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<Skeleton className='h-[350px]' />}>
          <StatusDistributionServer branch={assignedBranch} searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<Skeleton className='h-[350px]' />}>
          <RevenueChartServer branch={assignedBranch} searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<Skeleton className='h-[350px]' />}>
          <ProcessingTimeServer branch={assignedBranch} searchParams={searchParams} />
        </Suspense>
      </div>

      <Suspense fallback={<Skeleton className='h-[350px]' />}>
        <StaffWorkloadServer branch={assignedBranch} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function MetricsCardsServer({
  branch,
  searchParams,
}: {
  branch: string;
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = await searchParams;
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch as any, filters);

  const cards = [
    {
      title: 'Total Applications',
      value: data.totalApplications.toLocaleString(),
      icon: IconBuilding,
      color: 'text-blue-600',
    },
    {
      title: 'Completed Applications',
      value: data.completedApplications.toLocaleString(),
      description: `${data.completionRate.toFixed(1)}% completion rate`,
      icon: IconCheck,
      color: 'text-green-600',
    },
    {
      title: 'Pending Applications',
      value: data.pendingApplications.toLocaleString(),
      icon: IconClock,
      color: 'text-amber-600',
    },
    {
      title: 'Avg Processing Time',
      value: `${data.avgProcessingTime.toFixed(1)}h`,
      icon: IconClock,
      color: 'text-purple-600',
    },
    {
      title: 'Total Revenue',
      value: `฿${(data.totalRevenue / 1000).toFixed(0)}K`,
      icon: IconCurrencyDollar,
      color: 'text-green-600',
    },
    {
      title: 'Active Staff',
      value: data.activeStaff.toString(),
      description: `${data.applicationsPerStaff} apps/staff`,
      icon: IconUsers,
      color: 'text-blue-600',
    },
  ];

  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
      {cards.map((card) => (
        <Card key={card.title} size='sm'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              {card.title}
            </CardTitle>
            <card.icon className={`size-5 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{card.value}</div>
            {card.description && (
              <p className='text-xs text-muted-foreground'>{card.description}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

async function ApplicationsTrendServer({
  branch,
  searchParams,
}: {
  branch: string;
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = await searchParams;
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch as any, filters);

  return <BranchApplicationsChart data={data.applicationTrend} />;
}

async function StatusDistributionServer({
  branch,
  searchParams,
}: {
  branch: string;
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = await searchParams;
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch as any, filters);

  return (
    <StatusDistributionChart
      data={data.statusDistribution}
      title='Application Status'
      description='Breakdown by status'
    />
  );
}

async function RevenueChartServer({
  branch,
  searchParams,
}: {
  branch: string;
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = await searchParams;
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch as any, filters);

  return <RevenueChart data={data.revenueTrend} totalRevenue={data.totalRevenue} />;
}

async function ProcessingTimeServer({
  branch,
  searchParams,
}: {
  branch: string;
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = await searchParams;
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch as any, filters);

  return (
    <ProcessingTimeChart
      data={data.applicationTrend}
      avgProcessingTime={data.avgProcessingTime}
    />
  );
}

async function StaffWorkloadServer({
  branch,
  searchParams,
}: {
  branch: string;
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = await searchParams;
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch as any, filters);

  return (
    <StaffWorkloadChart
      data={data.staffWorkload}
      averageWorkload={data.applicationsPerStaff}
    />
  );
}

function MetricsCardsSkeleton() {
  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
      {[...Array(6)].map((_, i) => (
        <Card key={i} size='sm'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <Skeleton className='h-4 w-32' />
            <Skeleton className='size-5 rounded' />
          </CardHeader>
          <CardContent>
            <Skeleton className='h-8 w-24' />
            <Skeleton className='mt-1 h-3 w-32' />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
