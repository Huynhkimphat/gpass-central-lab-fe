import { Suspense } from 'react';

import { Skeleton } from '@/components/ui/skeleton';

import { DateRangeFilter } from '../../../../components/date-range-filter';
import { getBranchOverviewEnhanced } from '../../queries';
import { BranchFilterParams } from '../../type';
import { StatusDistributionChart } from '../shared/status-distribution-chart';
import {
  BranchComparisonChart,
  BranchComparisonChartSkeleton,
} from './branch-comparison-chart';
import { BranchMapView } from './branch-map-view';
import { BranchSummaryCards, BranchSummaryCardsSkeleton } from './branch-summary-cards';
import { BranchTable, BranchTableSkeleton } from './branch-table';
import { EnhancedComparisonChart } from './enhanced-comparison-chart';

export async function BranchOverviewDashboard({
  searchParams,
}: {
  searchParams?: Promise<{ startDate?: string; endDate?: string }>;
}) {
  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-start justify-between'>
        <div>
          <h1 className='text-2xl font-semibold'>All Branches Overview</h1>
          <p className='text-muted-foreground'>
            Summary of all branch performance and statistics
          </p>
        </div>
        <DateRangeFilter />
      </div>

      <Suspense fallback={<EnhancedSummaryCardsSkeleton />}>
        <EnhancedSummaryCardsServer searchParams={searchParams} />
      </Suspense>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <Suspense fallback={<StatusDistributionSkeleton />}>
          <StatusDistributionServer searchParams={searchParams} />
        </Suspense>

        <Suspense fallback={<BranchComparisonChartSkeleton />}>
          <BranchComparisonChartServer searchParams={searchParams} />
        </Suspense>
      </div>

      <Suspense fallback={<EnhancedComparisonSkeleton />}>
        <EnhancedComparisonServer searchParams={searchParams} />
      </Suspense>

      <Suspense fallback={<BranchMapSkeleton />}>
        <BranchMapServer searchParams={searchParams} />
      </Suspense>

      <Suspense fallback={<BranchTableSkeleton />}>
        <BranchTableServer searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function EnhancedSummaryCardsServer({
  searchParams,
}: {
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

  const data = await getBranchOverviewEnhanced(filters);

  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
      <BranchSummaryCards
        data={{
          totalAllBranches: data.totalAllBranches,
          branches: data.branches,
        }}
        enhanced={{
          totalApplications: data.totalApplications,
          totalRevenue: data.totalRevenue,
          avgProcessingTime: data.avgProcessingTime,
        }}
      />
    </div>
  );
}

async function StatusDistributionServer({
  searchParams,
}: {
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

  const data = await getBranchOverviewEnhanced(filters);

  return (
    <StatusDistributionChart
      data={data.overallStatusDistribution}
      title='Overall Status Distribution'
      description='Application status across all branches'
    />
  );
}

async function BranchComparisonChartServer({
  searchParams,
}: {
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

  const data = await getBranchOverviewEnhanced(filters);

  return (
    <BranchComparisonChart
      data={{
        totalAllBranches: data.totalAllBranches,
        branches: data.branches,
      }}
    />
  );
}

async function EnhancedComparisonServer({
  searchParams,
}: {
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

  const data = await getBranchOverviewEnhanced(filters);

  return <EnhancedComparisonChart branches={data.branches} />;
}

async function BranchMapServer({
  searchParams,
}: {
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

  const data = await getBranchOverviewEnhanced(filters);

  return <BranchMapView branches={data.branches} />;
}

async function BranchTableServer({
  searchParams,
}: {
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

  const data = await getBranchOverviewEnhanced(filters);

  return (
    <BranchTable
      data={{
        totalAllBranches: data.totalAllBranches,
        branches: data.branches,
      }}
    />
  );
}

// Skeleton components
function EnhancedSummaryCardsSkeleton() {
  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {[...Array(4)].map((_, i) => (
        <Skeleton key={i} className='h-32' />
      ))}
    </div>
  );
}

function StatusDistributionSkeleton() {
  return <Skeleton className='h-[400px]' />;
}

function EnhancedComparisonSkeleton() {
  return <Skeleton className='h-[500px]' />;
}

function BranchMapSkeleton() {
  return <Skeleton className='h-[600px]' />;
}
