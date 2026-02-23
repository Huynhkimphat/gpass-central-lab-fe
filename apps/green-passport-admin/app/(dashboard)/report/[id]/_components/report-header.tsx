'use client';

import { ChevronLeft, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ReportData, ReportStatus } from '../../_lib/type';
import { ROUTES } from '@/lib/routes';

interface ReportHeaderProps {
  report: ReportData;
  onApprove: () => void;
  onReject: () => void;
}

export function ReportHeader({ report, onApprove, onReject }: ReportHeaderProps) {
  const router = useRouter();
  const isPending = report.status === ReportStatus.PENDING;

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Button
          variant='ghost'
          size='icon'
          className='rounded-xl'
          onClick={() => router.push(ROUTES.REPORT.LIST as any)}
        >
          <ChevronLeft className='size-5' />
        </Button>
        <div className='w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center'>
          <AlertTriangle className='w-6 h-6 text-primary' />
        </div>
        <div>
          <h1 className='text-2xl font-bold'>Report Detail</h1>
          <p className='text-muted-foreground text-sm flex items-center gap-2'>
            Review and manage reported content
          </p>
        </div>
      </div>
      {isPending && (
        <div className='flex items-center gap-3'>
          <Button
            variant='outline'
            className='rounded-xl px-6'
            onClick={onReject}
          >
            Reject
          </Button>
          <Button
            className='rounded-xl px-6 bg-green-600 hover:bg-green-700'
            onClick={onApprove}
          >
            Hide
          </Button>
        </div>
      )}
    </div>
  );
}
