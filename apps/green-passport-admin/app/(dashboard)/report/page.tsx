
'use client';

import { ReportFilters } from './_components/report-filters';
import { ReportTable } from './_components/report-table';
import { useReportStore } from './_lib/store';
import { Loader2 } from 'lucide-react';

export default function ReportPage() {
  return <ReportPageContent />;
}

function ReportPageContent() {
  const { reports, isLoading } = useReportStore();

  if (isLoading) {
    return (
      <div className='flex items-center justify-center min-h-[500px]'>
        <Loader2 className='size-8 animate-spin text-primary' />
      </div>
    );
  }

  return (
    <div className='flex flex-col gap-6 p-6 h-full'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight flex items-center gap-2'>
            Report Management
            <span className='text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full'>
              {reports.length} Total
            </span>
          </h1>
          <p className='text-muted-foreground text-sm'>
            Manage reported content to maintain community standards.
          </p>
        </div>
      </div>

      <div className='bg-white rounded-[24px] border border-border shadow-sm flex flex-col min-h-0 flex-1 overflow-hidden'>
        <div className='p-4 border-b bg-muted/5'>
          <ReportFilters />
        </div>
        <div className='flex-1 overflow-hidden p-4'>
          <ReportTable />
        </div>
      </div>
    </div>
  );
}
