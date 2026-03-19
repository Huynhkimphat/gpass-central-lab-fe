import { BarChart2 } from 'lucide-react';

export default function ReportHeader() {
  return (
    <div className='flex items-center justify-between shrink-0'>
      <div className='flex items-center gap-3'>
        <div className='rounded-lg bg-primary/10 p-2'>
          <BarChart2 className='size-5 text-primary' />
        </div>
        <div>
          <h1 className='text-xl font-semibold tracking-tight'>Report</h1>
          <p className='text-xs text-muted-foreground'>
            Analytics &amp; performance overview
          </p>
        </div>
      </div>
    </div>
  );
}
