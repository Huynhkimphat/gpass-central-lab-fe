import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { IconCheck, IconClock, IconCurrencyDollar, IconFlask } from '@tabler/icons-react';

import { DateRangeFilter } from '@/components/date-range-filter';
import PageHeaderText from '@/components/layout/page-header-text';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { logAdminBranchOverviewView } from '@/features/audit/actions';
import {
  SamplesProcessedChart,
  ThailandBranchMap,
  TopTestingServicesChart,
} from '@/features/branch/components/admin-analytics';
import { StatusDistributionChart } from '@/features/branch/components/shared/status-distribution-chart';
import { BRANCH_OPTIONS, getBranchLabel } from '@/features/branch/config';
import {
  getAdminAssignedBranch,
  getBranchDetailsEnhanced,
} from '@/features/branch/queries';
import { BranchFilterParams } from '@/features/branch/type';
import { isSuperAdmin } from '@/lib/auth-utils';
import ConfigWrapper from '@/providers/config-wrapper';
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

  // Log audit event (fire and forget - don't block rendering)
  const params = await searchParams;
  logAdminBranchOverviewView(assignedBranch, branchLabel, {
    startDate: params.startDate,
    endDate: params.endDate,
  });

  return (
    <ConfigWrapper>
      <div className='flex flex-col gap-6'>
        {/* Header */}
        <div className='flex items-start justify-between'>
          <PageHeaderText
            title='Admin Analytics'
            description={`${
              branchLabel ? `${branchLabel} - ` : ''
            }Performance metrics and analytics`}
          />
          <DateRangeFilter />
        </div>

        {/* KPI Cards Row */}
        <Suspense fallback={<KPICardsSkeleton />}>
          <KPICardsServer branch={assignedBranch} searchParams={searchParams} />
        </Suspense>

        {/* Map and Bar Chart Row */}
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
          <Suspense fallback={<Skeleton className='h-[340px]' />}>
            <BranchMapServer branch={assignedBranch} searchParams={searchParams} />
          </Suspense>

          <Suspense fallback={<Skeleton className='h-[340px]' />}>
            <SamplesChartServer branch={assignedBranch} searchParams={searchParams} />
          </Suspense>
        </div>

        {/* Pie Chart and Status Distribution Row */}
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
          <Suspense fallback={<Skeleton className='h-[340px]' />}>
            <TestingServicesServer branch={assignedBranch} searchParams={searchParams} />
          </Suspense>

          <Suspense fallback={<Skeleton className='h-[340px]' />}>
            <StatusDistributionServer
              branch={assignedBranch}
              searchParams={searchParams}
            />
          </Suspense>
        </div>
      </div>
    </ConfigWrapper>
  );
}

// KPI Cards matching the design: Total Revenue, Total Samples, Avg TAT, Pass/Fail Ratio
async function KPICardsServer({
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

  // Calculate pass/fail ratio from status distribution
  const completed = data.statusDistribution.find((s) => s.status === 'completed');
  const rejected = data.statusDistribution.find((s) => s.status === 'rejected');
  const passRate = completed?.percentage || 0;
  const failRate = rejected?.percentage || 0;

  const cards = [
    {
      title: 'Total Revenue',
      value: `฿${data.totalRevenue.toLocaleString()}`,
      icon: IconCurrencyDollar,
      color: 'text-green-600 bg-green-50',
    },
    {
      title: 'Total Samples',
      value: data.totalApplications.toLocaleString(),
      icon: IconFlask,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      title: 'Avg. TAT',
      value: `${(data.avgProcessingTime / 24).toFixed(1)} Days`,
      icon: IconClock,
      color: 'text-amber-600 bg-amber-50',
    },
    {
      title: 'Pass/Fail Ratio',
      value: `${passRate.toFixed(0)}%/${failRate.toFixed(0)}%`,
      icon: IconCheck,
      color: 'text-emerald-600 bg-emerald-50',
    },
  ];

  return (
    <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
      {cards.map((card) => (
        <Card key={card.title} size='sm'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              {card.title}
            </CardTitle>
            <div className={`p-1.5 rounded-md ${card.color}`}>
              <card.icon className='size-4' />
            </div>
          </CardHeader>
          <CardContent>
            <div className='text-xl font-bold'>{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Thailand Branch Map
async function BranchMapServer({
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

  // Mock branch samples data for the map legend
  const branchData = [{ branch: branch, samples: data.totalApplications }];

  return <ThailandBranchMap branchData={branchData} />;
}

// Samples Processed Bar Chart
async function SamplesChartServer({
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

  // Generate mock data for all branches for comparison
  const branchOptions = BRANCH_OPTIONS.filter((b) => b.value !== 'all');
  const samplesData = branchOptions.map((b) => {
    if (b.value === branch) {
      return {
        branch: b.label,
        samples: data.totalApplications,
        revenue: data.totalRevenue,
      };
    }
    // Mock data for other branches
    const mockSamples = Math.floor(Math.random() * 3000) + 500;
    return {
      branch: b.label,
      samples: mockSamples,
      revenue: mockSamples * 150,
    };
  });

  return (
    <SamplesProcessedChart
      data={samplesData}
      title='Samples Processed'
      description='Samples processed by branch'
      showRevenue={false}
    />
  );
}

// Top Testing Services Pie Chart
async function TestingServicesServer({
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
  const total = data.totalApplications;

  // Mock testing services data based on total applications
  const servicesData = [
    { name: 'Pesticide Residue', value: Math.floor(total * 0.47), percentage: 47 },
    { name: 'Microbiological', value: Math.floor(total * 0.17), percentage: 17 },
    { name: 'Nutritional Analysis', value: Math.floor(total * 0.11), percentage: 11 },
    { name: 'Heavy Metals', value: Math.floor(total * 0.15), percentage: 15 },
    { name: 'Other', value: Math.floor(total * 0.1), percentage: 10 },
  ];

  return (
    <TopTestingServicesChart
      data={servicesData}
      title='Top Testing Services'
      description='Distribution of testing types'
    />
  );
}

// Status Distribution Chart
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

function KPICardsSkeleton() {
  return (
    <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
      {[...Array(4)].map((_, i) => (
        <Card key={i} size='sm'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <Skeleton className='h-3 w-20' />
            <Skeleton className='size-7 rounded-md' />
          </CardHeader>
          <CardContent>
            <Skeleton className='h-6 w-24' />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
