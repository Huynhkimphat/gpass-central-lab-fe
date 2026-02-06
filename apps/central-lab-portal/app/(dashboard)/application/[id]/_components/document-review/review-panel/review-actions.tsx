'use client';

import { useState, useTransition } from 'react';

import type { PendingPdfFile } from '@dt/pdf-upload';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from 'sonner';

import {
  approveTestResult,
  rejectTestResult,
  uploadCommentFile,
} from '@/app/(dashboard)/application/[id]/_lib/actions';
import type { ReviewDocument } from '@/app/(dashboard)/application/[id]/_lib/type';
import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ReviewActionsProps {
  document: ReviewDocument | null;
  applicationId: string;
  attachments?: PendingPdfFile[];
  onSuccess?: () => void;
}

// Statuses that indicate the document has been reviewed
const REVIEWED_STATUSES: ApplicationStatus[] = [
  ApplicationStatus.COMPLETED,
  ApplicationStatus.CANCELED,
  ApplicationStatus.ACCEPTED, // FIXME: verify this status
];

// Statuses that allow review actions
const REVIEWABLE_STATUSES: ApplicationStatus[] = [
  ApplicationStatus.NEW,
  ApplicationStatus.WAITING,
  ApplicationStatus.PROCESSING,
];

export function ReviewActions({
  document,
  applicationId,
  attachments = [],
  onSuccess,
}: ReviewActionsProps) {
  const [comments, setComments] = useState('');
  const [isPending, startTransition] = useTransition();

  const isReviewed = document?.status && REVIEWED_STATUSES.includes(document.status);
  const isReviewable = document?.status && REVIEWABLE_STATUSES.includes(document.status);

  const uploadAttachments = async (): Promise<string[]> => {
    if (attachments.length === 0) return [];

    const uploadPromises = attachments.map(async (attachment) => {
      const formData = new FormData();
      formData.append('file', attachment.file);
      return uploadCommentFile(formData);
    });

    return Promise.all(uploadPromises);
  };

  const handleApprove = () => {
    startTransition(async () => {
      try {
        // Upload attachments first
        const fileIds = await uploadAttachments();

        await approveTestResult(applicationId, comments || undefined, fileIds);
        toast.success('Document approved successfully');
        setComments('');
        onSuccess?.();
      } catch {
        toast.error('Failed to approve document');
      }
    });
  };

  const handleReject = () => {
    if (!comments.trim()) {
      return;
    }
    startTransition(async () => {
      try {
        // Upload attachments first
        const fileIds = await uploadAttachments();

        await rejectTestResult(applicationId, comments, fileIds);
        toast.success('Document rejected');
        setComments('');
        onSuccess?.();
      } catch {
        toast.error('Failed to reject document');
      }
    });
  };

  // Show reviewed status when document has been approved or rejected
  if (isReviewed && document) {
    const isApproved =
      document.status === ApplicationStatus.COMPLETED || ApplicationStatus.ACCEPTED;

    return (
      <div className='space-y-4'>
        <h3 className='font-semibold'>Review Status</h3>

        <div className='flex flex-col items-center gap-3 rounded-lg border bg-muted/50 p-6'>
          {isApproved ? (
            <>
              <CheckCircle className='size-12 bg-accent' />
              <Badge className='bg-primary px-4 py-1 text-white'>Approved</Badge>
            </>
          ) : (
            <>
              <XCircle className='size-12 text-destructive' />
              <Badge variant='destructive' className='px-4 py-1'>
                Rejected
              </Badge>
            </>
          )}
        </div>

        <p className='text-center text-xs text-muted-foreground'>
          This document has already been reviewed
        </p>
      </div>
    );
  }

  const isDisabled = !document || isPending || !isReviewable;
  const canReject = !isDisabled && comments.trim().length > 0;

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <h3 className='font-semibold'>Review Verdict</h3>
        {document?.status && (
          <Badge variant='outline' className='gap-1 leading-none'>
            <Clock className='size-3' />
            {document.status}
          </Badge>
        )}
      </div>

      <Textarea
        placeholder='Add notes or reason for rejection...'
        className='min-h-30 resize-none'
        value={comments}
        onChange={(e) => setComments(e.target.value)}
        disabled={isDisabled}
      />

      <div className='grid grid-cols-2 gap-2'>
        <Button className='bg-primary' onClick={handleApprove} disabled={isDisabled}>
          <CheckCircle className='mr-2 size-4' />
          {isPending ? 'Approving...' : 'Approve'}
        </Button>
        <Button variant='destructive' onClick={handleReject} disabled={!canReject}>
          <XCircle className='mr-2 size-4' />
          {isPending ? 'Rejecting...' : 'Reject'}
        </Button>
      </div>

      {!document && (
        <p className='text-xs text-muted-foreground'>Select a document to review</p>
      )}
    </div>
  );
}
