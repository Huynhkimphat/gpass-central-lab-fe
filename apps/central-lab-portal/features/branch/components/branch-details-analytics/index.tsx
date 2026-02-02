import Link from 'next/link';
import { Suspense } from 'react';

import { IconArrowLeft } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';
import { CentralLabBranch } from '@/types/central-lab-form';

import { getBranchDetails } from '../../queries';
import {
  BranchApplicationsChart,
  BranchApplicationsChartSkeleton,
} from './branch-applications-chart';
import { BranchMetricsCards, BranchMetricsCardsSkeleton } from './branch-metrics-cards';
import {
  BranchPerformanceChart,
  BranchPerformanceChartSkeleton,
} from './branch-performance-chart';

interface BranchDetailsAnalyticsProps {
  branch: CentralLabBranch;
}

const BRANCH_LABELS: Record<CentralLabBranch, string> = {
  [CentralLabBranch.BANGKOK]: 'Bangkok',
  [CentralLabBranch.CHIANG_MAI]: 'Chiang Mai',
  [CentralLabBranch.KHON_KAEN]: 'Khon Kaen',
  [CentralLabBranch.SONGKHLA]: 'Songkhla',
  [CentralLabBranch.CHACHOENGSAO]: 'Chachoengsao',
  [CentralLabBranch.SAMUT_SAKHON]: 'Samut Sakhon',
};

export async function BranchDetailsAnalytics({ branch }: BranchDetailsAnalyticsProps) {
  const branchLabel = BRANCH_LABELS[branch] || branch;

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-center gap-4'>
        <Button variant='ghost' size='sm' render={<Link href='/overview' />}>
          <IconArrowLeft className='size-4 mr-2' />
          Back to Overview
        </Button>
      </div>

      <div>
        <h1 className='text-2xl font-semibold'>{branchLabel} Branch Analytics</h1>
        <p className='text-muted-foreground'>
          Detailed performance metrics and statistics for {branchLabel} branch
        </p>
      </div>

      <Suspense fallback={<BranchMetricsCardsSkeleton />}>
        <BranchMetricsCardsServer branch={branch} />
      </Suspense>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        <Suspense fallback={<BranchApplicationsChartSkeleton />}>
          <BranchApplicationsChartServer branch={branch} />
        </Suspense>

        <Suspense fallback={<BranchPerformanceChartSkeleton />}>
          <BranchPerformanceChartServer branch={branch} />
        </Suspense>
      </div>
    </div>
  );
}

async function BranchMetricsCardsServer({ branch }: { branch: CentralLabBranch }) {
  const data = await getBranchDetails(branch);
  return <BranchMetricsCards data={data} />;
}

async function BranchApplicationsChartServer({ branch }: { branch: CentralLabBranch }) {
  const data = await getBranchDetails(branch);
  return <BranchApplicationsChart data={data} />;
}

async function BranchPerformanceChartServer({ branch }: { branch: CentralLabBranch }) {
  const data = await getBranchDetails(branch);
  return <BranchPerformanceChart data={data} />;
}
