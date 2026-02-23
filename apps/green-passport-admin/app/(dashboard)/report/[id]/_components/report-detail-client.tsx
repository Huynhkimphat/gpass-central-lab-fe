'use client';

import { useParams, useRouter } from 'next/navigation';
import { Loader2, AlertTriangle, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useReportStore } from '../../_lib/store';
import { toast } from 'sonner';
import { ReportContentSection } from './report-content-section';
import { ReportInfoSidebar } from './report-info-sidebar';
import { ROUTES } from '@/lib/routes';
import { ReportStatus } from '../../_lib/type';

import { useState } from 'react';
import { ReportHeader } from './report-header';
import { ReportActionDialog } from './report-action-dialog';

export function ReportDetailClient() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const { getReportById, getPostById, approveReport, rejectReport, isLoading, reports } = useReportStore();

  const [isApproveOpen, setIsApproveOpen] = useState(false);
  const [isRejectOpen, setIsRejectOpen] = useState(false);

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
    approveReport(report.id);
    toast.success('Report approved and content hidden.');
  };

  const handleReject = () => {
    rejectReport(report.id);
    toast.success('Report rejected.');
  };

  return (
    <div className='space-y-6 max-w-[1440px] w-full mx-auto'>
      <ReportHeader
        report={report}
        onApprove={() => setIsApproveOpen(true)}
        onReject={() => setIsRejectOpen(true)}
      />

      <div className='grid grid-cols-12 gap-6'>
        {/* Left Column - Main Content */}
        <div className='col-span-12 lg:col-span-8 space-y-6'>
          <ReportContentSection
            report={report}
            post={post}
            allReports={reports}
            onReject={() => setIsRejectOpen(true)}
            onHide={() => setIsApproveOpen(true)}
          />
        </div>

        {/* Right Column - Sidebar */}
        <div className='col-span-12 lg:col-span-4 space-y-6'>
          <ReportInfoSidebar report={report} />
        </div>
      </div>

      <ReportActionDialog
        isOpen={isApproveOpen}
        onClose={() => setIsApproveOpen(false)}
        onConfirm={handleApprove}
        title="Hide this reported content?"
        description={`This content will be hidden from the platform and no longer visible to users.\n\nAre you sure you want to hide this content?`}
        confirmText="Confirm Hide"
      />

      <ReportActionDialog
        isOpen={isRejectOpen}
        onClose={() => setIsRejectOpen(false)}
        onConfirm={handleReject}
        title="Reject this report?"
        description={`This report will be marked as invalid, and no action will be taken on the reported content.\n\nAre you sure you want to reject this report?`}
        confirmText="Confirm Reject"
        confirmVariant="destructive"
      />
    </div>
  );
}
