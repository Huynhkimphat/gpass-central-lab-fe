'use client';

import * as React from 'react';

import { Download, Loader2, Send } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { Switch } from '@/components/ui/switch';
import useFormatDate from '@/hooks/use-format-date';
import { useIsMobile } from '@/hooks/use-mobile';

import { ApplicationData, ApplicationStatus } from '../type';

interface ApplicationDetailContentProps {
  application: ApplicationData;
}

const DEFAULT_VALUE = '--';

export function ApplicationDetailContent({ application }: ApplicationDetailContentProps) {
  const { formatDate } = useFormatDate();
  const isMobile = useIsMobile();
  const [viewMode, setViewMode] = React.useState<'wizard' | 'print'>('wizard');

  // Format the title
  const title = application.number;

  const handleViewModeChange = (checked: boolean) => {
    setViewMode(checked ? 'print' : 'wizard');
  };

  const handleDownloadPDF = () => {
    // TODO: Implement PDF download logic
    console.log('Download PDF for application:', application.id);
  };

  const handleSubmitTestResult = () => {
    // TODO: Implement submit test result logic
    console.log('Submit test result for application:', application.id);
  };

  const statusConfig = {
    [ApplicationStatus.WAITING]: {
      label: 'Pending',
      variant: 'outline' as const,
    },
    [ApplicationStatus.PROCESSING]: {
      label: 'Processing',
      variant: 'secondary' as const,
    },
    [ApplicationStatus.COMPLETED]: {
      label: 'Completed',
      variant: 'default' as const,
    },
    [ApplicationStatus.CANCELLED]: {
      label: 'Cancelled',
      variant: 'destructive' as const,
    },
    [ApplicationStatus.NEW]: {
      label: 'New',
      variant: 'outline' as const,
    },
  };

  const statusInfo =
    statusConfig[application.status] || statusConfig[ApplicationStatus.WAITING];

  return (
    <ResizablePanelGroup
      direction={isMobile ? 'vertical' : 'horizontal'}
      className='w-full min-h-[80vh]'
    >
      {/* Left Column - 70% (Initially) */}
      <ResizablePanel
        defaultSize={isMobile ? 100 : 70}
        minSize={isMobile ? 0 : 50}
        maxSize={isMobile ? 100 : 80}
      >
        <Card className='h-full'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0'>
            <CardTitle className='text-2xl'>{title}</CardTitle>
            <div className='flex items-center space-x-2'>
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
          <CardContent className='p-0'>
            <div className='relative min-h-[60vh] h-full p-6'>
              {viewMode === 'wizard' ? (
                <div className='flex h-full min-h-[400px] items-center justify-center border-2 border-dashed rounded-lg'>
                  <p className='text-muted-foreground'>Wizard View Content Placeholder</p>
                </div>
              ) : (
                <div className='flex h-full min-h-[400px] items-center justify-center border-2 border-dashed rounded-lg'>
                  <p className='text-muted-foreground'>Print View Content Placeholder</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </ResizablePanel>

      <ResizableHandle withHandle={!isMobile} className='bg-transparent' />

      {/* Right Column - 30% (Initially) */}
      <ResizablePanel
        defaultSize={isMobile ? 100 : 30}
        minSize={isMobile ? 0 : 20}
        maxSize={isMobile ? 100 : 50}
      >
        <div className={isMobile ? 'pt-6' : 'pl-6'}>
          <Card>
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
                <Button
                  onClick={handleDownloadPDF}
                  className='w-full text-base'
                  variant='outline'
                >
                  <Download className='mr-2 h-5 w-5' />
                  Download PDF
                </Button>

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
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
