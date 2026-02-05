'use client';

import { useState } from 'react';

import {
  ApplicationData,
  ApplicationStatus,
} from '@/app/(dashboard)/application/_lib/type';
import DownloadPdfButton from '@/components/application-detail/download-pdf-button';
import { HeaderActions } from '@/components/layout/header-actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useIsMobile } from '@/hooks/use-mobile';

import ApplicationDetailView from './left-panel/detail';
import { PrintViewContent } from './left-panel/print-view-content';
import { WizardViewContent } from './left-panel/wizard-view/wizard-view-content';
import { RequestRetestDialog } from './request-retest-dialog';
import { ApplicationTimeline } from './right-panel/timeline';
import { SubmitResultDialog } from './submit-result-dialog';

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
    <div className='flex w-full flex-1 flex-col min-h-0'>
      <HeaderActions>
        <div className='flex items-center gap-2'>
          {application.status === ApplicationStatus.CANCELED && (
            <Button variant='ghost' className='text-red-500 bg-red-50/50'>
              Failed Test
            </Button>
          )}
          {/*
          FIXME:
          The DownloadPdfButton does not smoth action when downloading.
          Replica Down load pdf with simply view pdf file and let browser support download?
          or Propose new one
          */}
          <DownloadPdfButton />
          <SubmitResultDialog application={application} />
          <RequestRetestDialog applicationId={application.id} />
        </div>
      </HeaderActions>
      <ResizablePanelGroup
        direction={isMobile ? 'vertical' : 'horizontal'}
        className='min-h-0 w-full flex-1 pt-2'
      >
        {/* Left Column */}
        <ResizablePanel defaultSize={70} minSize={50}>
          <ScrollArea className='h-full w-full md:pr-2'>
            <ApplicationDetailView application={application} />

            <Tabs
              value={viewMode}
              onValueChange={(value) => setViewMode(value as 'wizard' | 'print')}
            >
              <Card size='sm' className='mt-4'>
                <CardHeader className='flex items-center'>
                  <CardTitle className='text-lg'>{application?.number}</CardTitle>
                  <div className='ml-auto'>
                    <TabsList variant='line'>
                      <TabsTrigger value='wizard'>Wizard View</TabsTrigger>
                      <TabsTrigger value='print'>Print View</TabsTrigger>
                    </TabsList>
                  </div>
                </CardHeader>
                <CardContent>
                  <TabsContent value='wizard' className='mt-0'>
                    <WizardViewContent application={application?.content} />
                  </TabsContent>
                  <TabsContent value='print' className='mt-0'>
                    <PrintViewContent application={application?.content} />
                  </TabsContent>
                </CardContent>
              </Card>
            </Tabs>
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
