import {
  getCentralLabList,
  getReportSummary,
  getRevenueData,
  getServiceDistribution
} from '../_lib/queries';
import { ReportApiRequestParam, ReportSearchParams } from '../_lib/type';
import { CompletionRatePieChart } from './charts/completion-rate-pie';
import { RevenueChart } from './charts/revenue';
import { ServiceDistributionChart } from './charts/service-distribution';
import { ReportFilters } from './report-filters';
import { ReportSummaryCards } from './report-summary-cards';
// import { MonthlyTrendChart } from './charts/monthly-trend';
import { ReportTable } from './report-table';

interface ReportContentServerProps {
  apiParams: Partial<ReportApiRequestParam>;
  query: Partial<ReportSearchParams>;
}

export async function ReportContentServer({ apiParams, query }: ReportContentServerProps) {
  const [summary, revenueData, serviceData, listResponse] = await Promise.all([
    getReportSummary(apiParams),
    getRevenueData('month', apiParams.branch),
    getServiceDistribution(apiParams),
    getCentralLabList({
      ...query,
      page: Number(query.page || 1),
      pageSize: Number(query.size || 10),
    }),
  ]);

  return (
    <div className='flex flex-col gap-4 flex-1 min-h-0 pb-2'>
      {/* KPI Summary Cards */}
      <ReportSummaryCards summary={summary} />



      {/* Grid for charts */}
      <div className='flex flex-col gap-4'>
        {/* Row 1: Revenue (Wide) */}
        <div className='w-full'>
          <RevenueChart data={revenueData} serviceFilter={apiParams.service} />
        </div>

        {/* Row 2: Two Pie Charts side by side */}
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <ServiceDistributionChart data={serviceData} />
          <CompletionRatePieChart data={summary} />
        </div>

        {/* Row 3: Monthly Trend (Full width) */}
        {/* <div className='w-full'>
          <MonthlyTrendChart data={trendData} />
        </div> */}
      </div>

      {/* Filters */}
      <ReportFilters />

      {/* Applications Table */}
      <ReportTable 
        data={listResponse.data}
        total={listResponse.total}
        page={listResponse.page}
        pageSize={listResponse.pageSize}
      />
    </div>
  );
}

export function ReportContentSkeleton() {
  return (
    <div className='flex flex-col gap-4'>
      {/* KPI Cards skeleton */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {[...Array(3)].map((_, i) => (
          <div key={i} className='rounded-xl border bg-card p-6 space-y-3'>
            <div className='flex justify-between'>
              <div className='h-4 w-32 bg-muted animate-pulse rounded-xl' />
              <div className='h-7 w-7 bg-muted animate-pulse rounded-md' />
            </div>
            <div className='h-9 w-20 bg-muted animate-pulse rounded-xl' />
            <div className='h-3 w-40 bg-muted animate-pulse rounded-xl' />
            <div className='h-3 w-24 bg-muted animate-pulse rounded-xl' />
          </div>
        ))}
      </div>

      {/* Wide chart skeleton */}
      <div className='rounded-xl border bg-card p-6'>
        <div className='h-5 w-40 bg-muted animate-pulse rounded-xl mb-2' />
        <div className='h-3 w-64 bg-muted animate-pulse rounded-xl mb-6' />
        <div className='h-[220px] w-full bg-muted/50 animate-pulse rounded-xl' />
      </div>

      {/* Two chart skeletons */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {[...Array(2)].map((_, i) => (
          <div key={i} className='rounded-xl border bg-card p-6'>
            <div className='h-5 w-36 bg-muted animate-pulse rounded-xl mb-2' />
            <div className='h-3 w-52 bg-muted animate-pulse rounded-xl mb-6' />
            <div className='h-[220px] w-full bg-muted/50 animate-pulse rounded-xl' />
          </div>
        ))}
      </div>
    </div>
  );
}
