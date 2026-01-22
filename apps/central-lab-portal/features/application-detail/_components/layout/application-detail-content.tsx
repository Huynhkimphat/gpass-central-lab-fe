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

interface DetailListItem {
  label: string;
  value?: string | React.ReactNode;
}

function DetailList({ items }: { items: DetailListItem[] }) {
  return (
    <dl className='grid grid-cols-2 gap-x-4 gap-y-3'>
      {items.map((item) => (
        <div key={item.label}>
          <dt className='text-sm text-muted-foreground'>{item.label}</dt>
          <dd className='text-sm font-medium mt-0.5'>{item.value || DEFAULT_VALUE}</dd>
        </div>
      ))}
    </dl>
  );
}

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
        minSize={isMobile ? 0 : 50}
        maxSize={isMobile ? 100 : 80}
        className={isMobile ? '' : 'pr-2'}
      >
        <div className='flex flex-col gap-4 h-full'>
          <Card size='sm'>
            <CardHeader className='flex flex-row items-center'>
              <CardTitle className='text-lg'>{application.number}</CardTitle>
              <div className='inline-flex items-center ml-auto gap-2'>
                <Label htmlFor='view-mode' className='text-sm'>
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
        minSize={isMobile ? 0 : 30}
        maxSize={isMobile ? 100 : 50}
        className={isMobile ? 'pt-6' : 'pl-2'}
      >
        <Card size='sm'>
          <CardHeader className='pb-3'>
            <CardTitle>Application Details</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <DetailList
              items={[
                { label: 'Application ID', value: application.number },
                {
                  label: 'Status',
                  value: <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>,
                },
                { label: 'Payment ID', value: application.paymentId },
                {
                  label: 'Created By',
                  value: application.userCreated?.firstName,
                },
                {
                  label: 'Created Date',
                  value: formatDate(application.createdAt),
                },
              ]}
            />

            {/* Action Buttons */}
            <div className='flex gap-2 pt-2'>
              <DownloadPdfButton className='flex-1' />
              <Button onClick={handleSubmitTestResult} className='flex-1' size='sm'>
                <Send className='h-4 w-4' />
                Submit Result
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card size='sm' className='mt-4'>
          <CardHeader className='pb-3'>
            <CardTitle>Application Timeline</CardTitle>
            <CardDescription className='text-sm font-medium text-foreground'>
              # {application.number}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ApplicationTimeline />
          </CardContent>
        </Card>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
