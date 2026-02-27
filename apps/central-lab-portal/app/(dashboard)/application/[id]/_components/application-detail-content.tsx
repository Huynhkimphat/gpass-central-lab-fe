'use client';

import { useState } from 'react';

import {
  IconFileDescription,
  IconFolderExclamation,
  IconHash,
  IconInfoCircle,
  IconInfoHexagon,
  IconInfoSquare,
  IconMessage,
  IconSubmarine,
  IconSum,
  IconSumOff,
  IconTimeline,
} from '@tabler/icons-react';

import {
  ApplicationData,
  ApplicationStatus,
} from '@/app/(dashboard)/application/_lib/type';
import ViewPdfButton from '@/components/application-detail/view-pdf-button';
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
import { cn } from '@/lib/utils';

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

type MobileTab = 'details' | 'timeline' | 'comments';

interface MobileTabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function MobileTabButton({ active, onClick, icon, label }: MobileTabButtonProps) {
  return (
    <button
      type='button'
      onClick={onClick}
      className={cn(
        'flex flex-1 flex-col items-center gap-0.5 py-1.5 px-2 rounded-md transition-colors',
        active
          ? 'text-primary bg-primary/10'
          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
      )}
    >
      {icon}
      <span className='text-[10px] font-medium'>{label}</span>
    </button>
  );
}

export function ApplicationDetailContent({
  application,
  commentSection,
}: ApplicationDetailContentProps) {
  const isMobile = useIsMobile();
  const [viewMode, setViewMode] = useState<'wizard' | 'print'>('print');
  const [mobileTab, setMobileTab] = useState<MobileTab>('details');

  const headerActions = (
    <HeaderActions>
      <div className='flex items-center gap-2'>
        {application.status === ApplicationStatus.CANCELED && (
          <Button variant='ghost' className='text-red-500 bg-red-50/50'>
            Failed Test
          </Button>
        )}
        <ViewPdfButton />
        <SubmitResultDialog application={application} />
        <RequestRetestDialog applicationId={application.id} />
      </div>
    </HeaderActions>
  );

  // Mobile Layout with Bottom Tabs
  if (isMobile) {
    return (
      <div className='flex w-full flex-1 flex-col min-h-0'>
        {headerActions}

        {/* Content Area - Mobile compact padding */}
        <div className='flex-1 overflow-auto pb-14 **:data-[slot=card]:py-2 **:data-[slot=card-header]:px-2 **:data-[slot=card-content]:px-2'>
          {mobileTab === 'details' && (
            <div className='p-2 space-y-2'>
              <ApplicationDetailView application={application} />

              <Tabs
                value={viewMode}
                onValueChange={(value) => setViewMode(value as 'wizard' | 'print')}
              >
                <Card size='sm'>
                  <CardHeader className='flex items-center'>
                    <CardTitle className='text-sm truncate flex-1'>
                      {application?.number}
                    </CardTitle>
                    <div className='ml-auto shrink-0'>
                      <TabsList variant='line'>
                        <TabsTrigger value='wizard'>Wizard</TabsTrigger>
                        <TabsTrigger value='print'>Print</TabsTrigger>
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
            </div>
          )}

          {mobileTab === 'timeline' && (
            <div className='p-2'>
              <ApplicationTimeline application={application} />
            </div>
          )}

          {mobileTab === 'comments' && <div className='p-2'>{commentSection}</div>}
        </div>

        {/* Bottom Navigation */}
        <nav className='fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur-sm z-50 safe-area-pb'>
          <div className='flex justify-around py-1 px-2 gap-1'>
            <MobileTabButton
              active={mobileTab === 'details'}
              onClick={() => setMobileTab('details')}
              icon={<IconFileDescription className='size-4' />}
              label='Details'
            />
            <MobileTabButton
              active={mobileTab === 'timeline'}
              onClick={() => setMobileTab('timeline')}
              icon={<IconTimeline className='size-4' />}
              label='Timeline'
            />
            <MobileTabButton
              active={mobileTab === 'comments'}
              onClick={() => setMobileTab('comments')}
              icon={<IconMessage className='size-4' />}
              label='Comments'
            />
          </div>
        </nav>
      </div>
    );
  }

  // Desktop Layout with Resizable Panels
  return (
    <div className='flex w-full flex-1 flex-col min-h-0'>
      {headerActions}
      <ResizablePanelGroup direction='horizontal' className='min-h-0 w-full flex-1 pt-2'>
        {/* Left Column */}
        <ResizablePanel defaultSize={70} minSize={50}>
          <ScrollArea className='h-full w-full pr-2'>
            <ApplicationDetailView application={application} />

            <Tabs
              value={viewMode}
              onValueChange={(value) => setViewMode(value as 'wizard' | 'print')}
            >
              <Card size='sm' className='mt-4'>
                <CardHeader className='flex items-center'>
                  <CardTitle className='text-lg inline-flex gap-1 items-center'>
                    <IconHash className='size-4 text-muted-foreground' />
                    Summary view
                  </CardTitle>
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

        <ResizableHandle withHandle />

        {/* Right Column */}
        <ResizablePanel defaultSize={30} minSize={25}>
          <ScrollArea className='h-full w-full bg-muted/10 border-l'>
            <div className='flex flex-col gap-4 pl-2'>
              <ApplicationTimeline application={application} />
              {commentSection}
            </div>
          </ScrollArea>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
