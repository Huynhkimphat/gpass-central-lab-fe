import {
  getCompletionRate,
  getReportSummary,
  getRevenueData,
  getCentralLabList,
} from '../_lib/queries';
import { ReportApiRequestParam, ReportSearchParams } from '../_lib/type';
import { CompletionRateChart } from './charts/completion-rate';
import { RevenueChart } from './charts/revenue';
import { ReportSummaryCards } from './report-summary-cards';
import { ReportTable } from './report-table';

interface ReportContentServerProps {
  apiParams: Partial<ReportApiRequestParam>;
  query: Partial<ReportSearchParams>;
}

export async function ReportContentServer({ apiParams, query }: ReportContentServerProps) {
  const [summary, revenueData, completionRate, listResponse] = await Promise.all([
    getReportSummary(apiParams),
    getRevenueData(apiParams),
    getCompletionRate(apiParams),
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



      {/* Two charts side by side */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        <RevenueChart data={revenueData} />
        <CompletionRateChart data={completionRate} />
      </div>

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
