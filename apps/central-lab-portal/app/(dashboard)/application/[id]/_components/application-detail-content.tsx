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
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useIsMobile } from '@/hooks/use-mobile';

import { ApplicationTestResults } from '../_lib/test-results-type';
import ApplicationDetailView from './left-panel/detail';
import { PrintViewContent } from './left-panel/print-view/print-view-content';
import { TestResultsTable } from './left-panel/test-results';
import { WizardViewContent } from './left-panel/wizard-view/wizard-view-content';
import { ApplicationTimeline } from './right-panel/timeline';
import { ApplicationRightPanelDetail } from './right-panel/detail';

interface ApplicationDetailContentProps {
  application: ApplicationData;
  testResults: ApplicationTestResults[];
  commentSection?: React.ReactNode;
}

export function ApplicationDetailContent({
  application,
  testResults,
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
          <DownloadPdfButton />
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

            {/* Test Results Section */}
            <Card size='sm' className='mt-4'>
              <CardHeader>
                <CardTitle className='text-xl'>Test Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <h3 className='font-semibold'>Test Results History</h3>
                    <span className='text-sm text-muted-foreground'>
                      {testResults.length}{' '}
                      {testResults.length === 1 ? 'result' : 'results'}
                    </span>
                  </div>
                  <TestResultsTable testResults={testResults} />
                </div>
              </CardContent>
            </Card>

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
              <ApplicationRightPanelDetail />
              <ApplicationTimeline application={application} />
              {commentSection}
            </div>
          </ScrollArea>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
