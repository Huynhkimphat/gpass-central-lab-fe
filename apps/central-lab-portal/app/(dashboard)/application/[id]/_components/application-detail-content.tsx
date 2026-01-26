'use client';

import { useState } from 'react';

import { Send, TestTube } from 'lucide-react';

import {
  ApplicationData,
  ApplicationStatus,
} from '@/app/(dashboard)/application/_lib/type';
import DownloadPdfButton from '@/components/application-detail/download-pdf-button';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { useIsMobile } from '@/hooks/use-mobile';

import { PrintViewContent } from './left-panel/print-view/print-view-content';
import { WizardViewContent } from './left-panel/wizard-view/wizard-view-content';
import ApplicationDetailView from './right-panel/detail';
import { ApplicationTimeline } from './right-panel/timeline';

interface ApplicationDetailContentProps {
  application: ApplicationData;
  commentSection?: React.ReactNode;
}

export function ApplicationDetailContent({
  application,
  commentSection,
}: ApplicationDetailContentProps) {
  const isMobile = useIsMobile();
  const [viewMode, setViewMode] = useState<'wizard' | 'print'>('print');

  return (
    <div className='w-full'>
      {/* Action Buttons */}
      <div className='flex pb-3'>
        <div className='ml-auto flex space-x-1 gap-2'>
          <div>
            <Button variant='ghost' className='text-red-500 bg-red-50/50 flex-1'>
              {application.status === ApplicationStatus.CANCELED && 'Failed Test'}
            </Button>
          </div>
          <DownloadPdfButton className='flex-1' />
          <Button className='flex-1'>
            <Send className='size-5' />
            Submit Result
          </Button>
          <Button className='flex-1' variant='destructive'>
            <TestTube className='size-5' />
            Request Re-test
          </Button>
        </div>
      </div>
      <ResizablePanelGroup
        direction={isMobile ? 'vertical' : 'horizontal'}
        className='h-full w-full'
      >
        {/* Left Column */}
        <ResizablePanel defaultSize={70} minSize={50}>
          <ScrollArea className='h-full w-full md:pr-2'>
            <ApplicationDetailView application={application} />
            <Card size='sm' className='mt-4'>
              <CardHeader className='flex items-center'>
                <CardTitle className='text-lg'>{application?.number}</CardTitle>
                <div className='inline-flex items-center ml-auto gap-2'>
                  <Label htmlFor='view-mode' className='text-sm'>
                    {viewMode === 'wizard' ? 'Wizard View' : 'Print View'}
                  </Label>
                  <Switch
                    id='view-mode'
                    checked={viewMode === 'print'}
                    onCheckedChange={(checked) =>
                      setViewMode(checked ? 'print' : 'wizard')
                    }
                  />
                </div>
              </CardHeader>
              <CardContent>
                {viewMode === 'wizard' ? (
                  <WizardViewContent application={application?.content} />
                ) : (
                  <PrintViewContent application={application?.content} />
                )}
              </CardContent>
            </Card>
          </ScrollArea>
        </ResizablePanel>

        <ResizableHandle withHandle={!isMobile} />

        {/* Right Column */}
        <ResizablePanel defaultSize={30} minSize={25}>
          <ScrollArea className='h-full w-full bg-muted/10 border-l'>
            <div className='flex flex-col gap-4 md:pl-2'>
              <ApplicationTimeline application={application} />
              {commentSection}
            </div>
          </ScrollArea>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
