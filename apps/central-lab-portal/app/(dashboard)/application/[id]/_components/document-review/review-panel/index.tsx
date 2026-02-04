'use client';

import React from 'react';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

import type { ReviewDocument } from '../../../_lib/type';
import { DocumentMetadata } from './document-metadata';
import { ReviewActions } from './review-actions';

interface ReviewPanelProps {
  applicationId: string;
  document: ReviewDocument | null;
  children?: React.ReactNode;
}

export function ReviewPanel({ applicationId, document }: ReviewPanelProps) {
  return (
    <ScrollArea className='h-full bg-background border rounded-xl overflow-y-auto'>
      <div className='flex h-full flex-col p-6'>
        {/* Review Actions */}
        <ReviewActions applicationId={applicationId} document={document} />

        <div className=''>
          <Separator className='my-6' />
          {/* Document Metadata */}
          <DocumentMetadata document={document} />
        </div>

        {/* <Separator className='my-6' /> */}

        {/* Comments Section */}
        {/* <div className='min-h-0 flex-1'>{children}</div> */}
      </div>
    </ScrollArea>
  );
}
