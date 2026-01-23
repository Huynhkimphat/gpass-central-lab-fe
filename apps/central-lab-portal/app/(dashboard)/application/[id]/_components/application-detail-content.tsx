'use client';

import { useState } from 'react';

import { ApplicationData } from '@/app/(dashboard)/application/_lib/type';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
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

  const handleViewModeChange = (checked: boolean) => {
    setViewMode(checked ? 'print' : 'wizard');
  };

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
        className={isMobile ? '' : 'pr-1'}
      >
        <div className='flex flex-col gap-4 h-full'>
          <Card size='sm'>
            <CardHeader className='flex flex-row items-center'>
              <CardTitle className='text-lg'>{application?.number}</CardTitle>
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
                <WizardViewContent application={application?.content} />
              ) : (
                <PrintViewContent application={application?.content} />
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
        className={isMobile ? 'pt-6' : 'pl-1'}
      >
        <div className='flex flex-col sticky top-0 z-20'>
          <ApplicationDetailView application={application} />
          <ApplicationTimeline application={application} />
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
