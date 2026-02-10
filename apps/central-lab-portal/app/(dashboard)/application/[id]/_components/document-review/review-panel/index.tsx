'use client';

import React from 'react';

import { FileText, FlaskConical } from 'lucide-react';

import { REVIEWED_STATUSES } from '@/app/(dashboard)/application/_lib/config';
import type { TestResultItem } from '@/app/(dashboard)/application/_lib/type';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

import type { ReviewDocument } from '../../../_lib/type';
import { DocumentMetadata } from './document-metadata';
import { ReviewActions } from './review-actions';
import { TestResultCard } from './test-result-card';

interface ReviewPanelProps {
  applicationId: string;
  document: ReviewDocument | null;
  testResults?: TestResultItem[];
  note?: string;
  rejectReason?: string;
  children?: React.ReactNode;
}

export function ReviewPanel({
  applicationId,
  document,
  testResults,
  note,
  rejectReason,
  children,
}: ReviewPanelProps) {
  const isReviewed = document?.status && REVIEWED_STATUSES.includes(document.status);
  const hasTestResults = testResults && testResults.length > 0;

  console.log({ rejectReason, note, document, applicationId });

  return (
    <ScrollArea className='overflow-y-auto'>
      <div className='flex h-full flex-col gap-5 p-3 md:p-6'>
        {/* Review Actions (includes note/reason for reviewed state) */}
        <ReviewActions
          applicationId={applicationId}
          document={document}
          note={note}
          reason={rejectReason}
        />

        <Separator />

        {/* Test Results — promoted above metadata for importance */}
        {hasTestResults && (
          <div className='space-y-3'>
            <h4 className='flex items-center gap-2 text-sm font-semibold'>
              <FlaskConical className='size-4 text-primary' />
              Test Results
            </h4>
            <div className='max-h-80 space-y-3 overflow-y-auto'>
              {testResults.map((result, index) => (
                <TestResultCard key={index} testResult={result} />
              ))}
            </div>
          </div>
        )}

        {/* Document Details — collapsible secondary info */}
        {document && (
          <CollapsibleSection
            variant='inline'
            // defaultOpen={!isReviewed}
            title={
              <span className='flex items-center gap-2 text-sm font-semibold'>
                <FileText className='size-4 text-muted-foreground' />
                Document Details
              </span>
            }
          >
            <DocumentMetadata document={document} />
          </CollapsibleSection>
        )}

        {/* Comments Section */}
        <div className='min-h-0 flex-1'>{children}</div>
      </div>
    </ScrollArea>
  );
}
