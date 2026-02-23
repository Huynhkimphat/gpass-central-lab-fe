'use client';

import { useParams, useRouter } from 'next/navigation';
import { Loader2, AlertTriangle, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useReportStore } from '../../_lib/store';
import { toast } from 'sonner';
import { ReportInfoCard } from './report-info-card';
import { ReportActionCard } from './report-action-card';
import { ReportContentCard } from './report-content-card';
import { ReportStatus } from '../../_lib/type';
import { ROUTES } from '@/lib/routes';

export function ReportDetail() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const { getReportById, getPostById, approveReport, rejectReport, isLoading } = useReportStore();

  if (isLoading) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] gap-4'>
        <Loader2 className='w-8 h-8 text-primary animate-spin' />
        <p className='text-muted-foreground animate-pulse'>Loading report details...</p>
      </div>
    );
  }

  const report = getReportById(id);

  if (!report) {
    return (
      <div className='p-8 text-center space-y-4'>
        <AlertTriangle className='w-12 h-12 text-muted-foreground mx-auto opacity-20' />
        <p className='text-muted-foreground'>Report not found or has been removed.</p>
        <Button variant='outline' onClick={() => router.push(ROUTES.REPORT.LIST as any)}>
          Back to list
        </Button>
      </div>
    );
  }

  const post = getPostById(report.postId);

  const handleApprove = () => {
    if (confirm('Approve this report? Content will be hidden.')) {
      approveReport(report.id);
      toast.success('Report approved and content hidden.');
    }
  };

  const handleReject = () => {
    if (confirm('Reject this report?')) {
      rejectReport(report.id);
      toast.success('Report rejected.');
    }
  };

  const isPending = report.status === ReportStatus.PENDING;

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <div className='w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center'>
            <AlertTriangle className='w-6 h-6 text-primary' />
          </div>
          <div className='flex flex-col gap-1'>
            <h1 className='text-2xl font-bold'>{report.id}</h1>
            <p className='text-muted-foreground text-sm flex items-center gap-1'>
              Submitted By <span className='text-foreground font-semibold'>{report.submittedBy.fullName}</span>
              at <span className='text-foreground font-semibold'>{new Date(report.time).toLocaleString()}</span>
            </p>
            <p className='text-muted-foreground text-sm flex items-center gap-2'>
              {report.type}
              <span>•</span>
              <Badge
                variant={
                  report.status === ReportStatus.PENDING
                    ? 'secondary'
                    : report.status === ReportStatus.APPROVED
                      ? 'default'
                      : 'destructive'
                }
              >
                {report.status}
              </Badge>
              <div className='text-sm font-medium text-destructive flex items-center gap-2'>
                <AlertTriangle className='w-4 h-4' />
                {report.reason}
              </div>
            </p>
          </div>
        </div>
        {isPending && (
          <div className='flex items-center gap-3'>
            <Button
              variant='outline'
              className='rounded-xl gap-2 text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200'
              onClick={handleApprove}
            >
              <Check className='w-4 h-4' /> Approve
            </Button>
            <Button
              variant='outline'
              className='rounded-xl gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20'
              onClick={handleReject}
            >
              <X className='w-4 h-4' /> Reject
            </Button>
          </div>
        )}
      </div>

      <div className='grid grid-cols-12 gap-6'>
        {/* Left Column - Main Content */}
        <div className='col-span-12 lg:col-span-8 space-y-6'>
          <ReportContentCard report={report} post={post} />
        </div>

        {/* Right Column - Sidebar */}
        <div className='col-span-12 lg:col-span-4 space-y-6'>
          <ReportInfoCard report={report} />
          <ReportActionCard
            report={report}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        </div>
      </div>
    </div>
  );
}
