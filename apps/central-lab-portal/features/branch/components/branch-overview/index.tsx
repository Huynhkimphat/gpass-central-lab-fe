import { Suspense } from 'react';

import { getBranchOverview } from '../../queries';
import {
  BranchComparisonChart,
  BranchComparisonChartSkeleton,
} from './branch-comparison-chart';
import { BranchSummaryCards, BranchSummaryCardsSkeleton } from './branch-summary-cards';
import { BranchTable, BranchTableSkeleton } from './branch-table';

export async function BranchOverviewDashboard() {
  return (
    <div className='flex flex-col gap-6'>
      <div>
        <h1 className='text-2xl font-semibold'>All Branches Overview</h1>
        <p className='text-muted-foreground'>
          Summary of all branch performance and statistics
        </p>
      </div>

      <Suspense fallback={<BranchSummaryCardsSkeleton />}>
        <BranchSummaryCardsServer />
      </Suspense>

      <div className='grid grid-cols-1 xl:grid-cols-2 gap-6'>
        <Suspense fallback={<BranchComparisonChartSkeleton />}>
          <BranchComparisonChartServer />
        </Suspense>
      </div>

      <Suspense fallback={<BranchTableSkeleton />}>
        <BranchTableServer />
      </Suspense>
    </div>
  );
}

async function BranchSummaryCardsServer() {
  const data = await getBranchOverview();
  return <BranchSummaryCards data={data} />;
}

async function BranchComparisonChartServer() {
  const data = await getBranchOverview();
  return <BranchComparisonChart data={data} />;
}

async function BranchTableServer() {
  const data = await getBranchOverview();
  return <BranchTable data={data} />;
}
