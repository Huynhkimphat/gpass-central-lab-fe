'use client';

import { useState } from 'react';

import { Send } from 'lucide-react';

import DownloadPdfButton from '@/components/application-detail/download-pdf-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { Switch } from '@/components/ui/switch';
import { ApplicationTimeline } from '@/features/application-detail/_components/application-timeline';
import { PrintViewContent } from '@/features/application-detail/_components/layout/print-view-content';
import { WizardViewContent } from '@/features/application-detail/_components/layout/wizard-view-content';
import { getStatusConfig } from '@/features/application/config';
import { ApplicationData } from '@/features/application/type';
import useFormatDate from '@/hooks/use-format-date';
import { useIsMobile } from '@/hooks/use-mobile';

interface ApplicationDetailContentProps {
  application: ApplicationData;
  commentSection?: React.ReactNode;
}

const DEFAULT_VALUE = '--';

export function ApplicationDetailContent({
  application,
  commentSection,
}: ApplicationDetailContentProps) {
  const { formatDate } = useFormatDate();
  const isMobile = useIsMobile();
  const [viewMode, setViewMode] = useState<'wizard' | 'print'>('print');

  const handleViewModeChange = (checked: boolean) => {
    setViewMode(checked ? 'print' : 'wizard');
  };

  const handleSubmitTestResult = () => {
    // TODO: Implement submit test result logic
    console.log('Submit test result for application:', application.id);
  };

  const statusInfo = getStatusConfig(application.status);

  return (
    <ResizablePanelGroup
      direction={isMobile ? 'vertical' : 'horizontal'}
      className='w-full min-h-[80vh]'
    >
      {/* Left Column - 70% (Initially) */}
      <ResizablePanel
        defaultSize={isMobile ? 100 : 70}
        minSize={isMobile ? 0 : 70}
        maxSize={isMobile ? 100 : 80}
        className={isMobile ? '' : 'pr-2'}
      >
        <div className='flex flex-col gap-4 h-full'>
          <Card size='sm'>
            <CardHeader className='flex flex-row items-center'>
              <CardTitle className='text-2xl'>{application.number}</CardTitle>
              <div className='inline-flex items-center ml-auto space-x-2'>
                <Label htmlFor='view-mode' className='text-sm font-medium'>
                  {viewMode === 'wizard' ? 'Wizard View' : 'Print View'}
                </Label>
                <Switch
                  id='view-mode'
                  checked={viewMode === 'print'}
                  onCheckedChange={handleViewModeChange}
                />
              </div>
            </CardHeader>
            <CardContent>
              {viewMode === 'wizard' ? (
                <WizardViewContent application={application.content} />
              ) : (
                <PrintViewContent application={application.content} />
              )}
            </CardContent>
          </Card>

          {/* Comment Section */}
          {commentSection}
        </div>
      </ResizablePanel>

      <div className='px-3 h-full'>
        <ResizableHandle withHandle={!isMobile} className='h-full' />
      </div>

      {/* Right Column - 30% (Initially) */}
      <ResizablePanel
        defaultSize={isMobile ? 100 : 30}
        minSize={isMobile ? 0 : 20}
        maxSize={isMobile ? 100 : 30}
        className={isMobile ? 'pt-6' : 'pl-2'}
      >
        <Card size='sm'>
          <CardHeader>
            <CardTitle className='text-xl'>Application Details</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            {/* Application ID */}
            <div className='space-y-1'>
              <p className='text-base text-muted-foreground'>Application ID</p>
              <p className='text-base font-semibold'>
                {application.number || DEFAULT_VALUE}
              </p>
            </div>

            {/* Status */}
            <div className='space-y-1'>
              <p className='text-base text-muted-foreground'>Status</p>
              <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
            </div>

            {/* Payment ID */}
            <div className='space-y-1'>
              <p className='text-base text-muted-foreground'>Payment ID</p>
              <p className='text-base font-semibold'>
                {application.paymentId || DEFAULT_VALUE}
              </p>
            </div>

            {/* Created By */}
            <div className='space-y-1'>
              <p className='text-base text-muted-foreground'>Created By</p>
              <p className='text-base font-semibold'>
                {application.userCreated?.firstName || DEFAULT_VALUE}
              </p>
            </div>

            {/* Created Date */}
            <div className='space-y-1'>
              <p className='text-base text-muted-foreground'>Created Date</p>
              <p className='text-base font-semibold'>
                {formatDate(application.createdAt) || DEFAULT_VALUE}
              </p>
            </div>

            {/* Action Buttons */}
            <div className='pt-4 space-y-3'>
              <DownloadPdfButton />

              <Button
                onClick={handleSubmitTestResult}
                className='w-full text-base'
                variant='default'
              >
                <Send className='mr-2 h-5 w-5' />
                Submit Test Result
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card size='sm' className='mt-6'>
          <CardHeader>
            <CardTitle className='text-xl'>Application Timeline</CardTitle>
            <CardDescription className='text-lg text-card-foreground font-semibold'>
              <span className='text-xl font-bold mr-1'>#</span>
              {application.number}
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <ApplicationTimeline />
          </CardContent>
        </Card>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
