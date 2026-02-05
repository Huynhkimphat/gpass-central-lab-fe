import Link from 'next/link';
import { Suspense } from 'react';

import { IconArrowLeft } from '@tabler/icons-react';

import { DateRangeFilter } from '@/components/date-range-filter';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { CentralLabBranch } from '@/types/central-lab-form';

import { getBranchLabel } from '../../config';
import { getBranchDetailsEnhanced } from '../../queries';
import { BranchFilterParams } from '../../type';
import { StatusDistributionChart } from '../shared/status-distribution-chart';
import {
  BranchApplicationsChart,
  BranchApplicationsChartSkeleton,
} from './branch-applications-chart';
import { BranchMetricsCards, BranchMetricsCardsSkeleton } from './branch-metrics-cards';
import {
  BranchPerformanceChart,
  BranchPerformanceChartSkeleton,
} from './branch-performance-chart';
import { ProcessingTimeChart } from './processing-time-chart';
import { RevenueChart } from './revenue-chart';
import { StaffWorkloadChart } from './staff-workload-chart';

export interface BranchDetailsAnalyticsProps {
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}

export async function BranchDetailsAnalytics({
  branch,
  searchParams,
}: BranchDetailsAnalyticsProps) {
  const branchLabel = getBranchLabel(branch, 'en');

  return (
    <div className='flex flex-col gap-6'>
      {/* Breadcrumb - Fixed to remove redundant "branch" suffix */}
      <div className='flex items-center gap-4'>
        <Button variant='ghost' size='sm' render={<Link href='/overview' />}>
          <IconArrowLeft className='mr-2 size-4' />
          Back to Overview
        </Button>
      </div>

      <div className='flex items-start justify-between'>
        <div>
          <h1 className='text-2xl font-semibold'>{branchLabel} Branch Analytics</h1>
          <p className='text-muted-foreground'>
            Detailed performance metrics and statistics
          </p>
        </div>
        <DateRangeFilter />
      </div>

      <Suspense fallback={<EnhancedMetricsCardsSkeleton />}>
        <EnhancedMetricsCardsServer branch={branch} searchParams={searchParams} />
      </Suspense>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <Suspense fallback={<BranchApplicationsChartSkeleton />}>
          <BranchApplicationsChartServer branch={branch} searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<StatusDistributionSkeleton />}>
          <StatusDistributionServer branch={branch} searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<Skeleton className='h-[350px]' />}>
          <RevenueChartServer branch={branch} searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<Skeleton className='h-[350px]' />}>
          <ProcessingTimeChartServer branch={branch} searchParams={searchParams} />
        </Suspense>
      </div>

      <div className='grid grid-cols-1 gap-6'>
        <Suspense fallback={<BranchPerformanceChartSkeleton />}>
          <BranchPerformanceChartServer branch={branch} searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<Skeleton className='h-[350px]' />}>
          <StaffWorkloadChartServer branch={branch} searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function EnhancedMetricsCardsServer({
  branch,
  searchParams,
}: {
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch, filters);
  return <BranchMetricsCards data={data} enhanced />;
}

async function BranchApplicationsChartServer({
  branch,
  searchParams,
}: {
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch, filters);
  return <BranchApplicationsChart data={data.applicationTrend} />;
}

async function StatusDistributionServer({
  branch,
  searchParams,
}: {
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch, filters);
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
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch, filters);
  return <RevenueChart data={data.revenueTrend} totalRevenue={data.totalRevenue} />;
}

async function ProcessingTimeChartServer({
  branch,
  searchParams,
}: {
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch, filters);
  return (
    <ProcessingTimeChart
      data={data.applicationTrend}
      avgProcessingTime={data.avgProcessingTime}
    />
  );
}

async function BranchPerformanceChartServer({
  branch,
  searchParams,
}: {
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch, filters);
  return <BranchPerformanceChart data={data} />;
}

async function StaffWorkloadChartServer({
  branch,
  searchParams,
}: {
  branch: CentralLabBranch;
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const filters: BranchFilterParams = {};

  if (params.startDate) {
    filters.startDate = new Date(params.startDate);
  }
  if (params.endDate) {
    filters.endDate = new Date(params.endDate);
  }

  const data = await getBranchDetailsEnhanced(branch, filters);
  return (
    <StaffWorkloadChart
      data={data.staffWorkload}
      averageWorkload={data.applicationsPerStaff}
    />
  );
}

// Skeleton components
function EnhancedMetricsCardsSkeleton() {
  return <BranchMetricsCardsSkeleton count={8} />;
}

function StatusDistributionSkeleton() {
  return <Skeleton className='h-[350px]' />;
}
