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
    <div className='h-[calc(100vh-theme(spacing.24))] w-full overflow-hidden'>
      <ResizablePanelGroup
        direction={isMobile ? 'vertical' : 'horizontal'}
        className='h-full w-full'
      >
        {/* Left Column */}
        <ResizablePanel defaultSize={70} minSize={50}>
          <ScrollArea className='h-full w-full pr-2'>
            <div className='flex flex-col gap-4 mx-auto'>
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
              {commentSection}
            </div>
          </ScrollArea>
        </ResizablePanel>

        <ResizableHandle withHandle={!isMobile} />

        {/* Right Column */}
        <ResizablePanel defaultSize={30} minSize={25}>
          <ScrollArea className='h-full w-full bg-muted/10 border-l'>
            <div className='flex flex-col gap-4 pl-2'>
              <ApplicationDetailView application={application} />
              <ApplicationTimeline application={application} />
            </div>
          </ScrollArea>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
