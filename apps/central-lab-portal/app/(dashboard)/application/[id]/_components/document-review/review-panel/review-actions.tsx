'use client';

import { useState, useTransition } from 'react';

import { CheckCircle, Clock, FileSearch, XCircle } from 'lucide-react';
import { toast } from 'sonner';

import {
  approveTestResult,
  rejectTestResult,
} from '@/app/(dashboard)/application/[id]/_lib/actions';
import type { ReviewDocument } from '@/app/(dashboard)/application/[id]/_lib/type';
import {
  REVIEWED_STATUSES,
  REVIEWABLE_STATUSES,
} from '@/app/(dashboard)/application/_lib/config';
import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ReviewActionsProps {
  document: ReviewDocument | null;
  applicationId: string;
  note?: string;
  reason?: string;
  onSuccess?: () => void;
}

export function ReviewActions({
  document,
  applicationId,
  note,
  reason,
  onSuccess,
}: ReviewActionsProps) {
  const [comments, setComments] = useState('');
  const [isPending, startTransition] = useTransition();

  const isReviewed = document?.status && REVIEWED_STATUSES.includes(document.status);
  const isReviewable = document?.status && REVIEWABLE_STATUSES.includes(document.status);

  // No document selected — empty state
  if (!document) {
    return (
      <div className='flex flex-col items-center gap-3 py-8 text-center'>
        <div className='flex size-12 items-center justify-center rounded-full bg-muted'>
          <FileSearch className='size-6 text-muted-foreground' />
        </div>
        <div className='space-y-1'>
          <p className='text-sm font-medium'>No document selected</p>
          <p className='text-xs text-muted-foreground'>Select a document to start reviewing</p>
        </div>
      </div>
    );
  }

  // Reviewed state — polished Alert banner
  if (isReviewed) {
    const isApproved =
      document.status === ApplicationStatus.COMPLETED ||
      document.status === ApplicationStatus.ACCEPTED;

    const reviewMessage = isApproved ? note : reason;

    return (
      <div className='space-y-3'>
        <h3 className='text-sm font-semibold'>Review Status</h3>

        <Alert
          variant={isApproved ? 'default' : 'destructive'}
          className={
            isApproved
              ? 'border-green-500/30 bg-green-500/5'
              : undefined
          }
        >
          {isApproved ? (
            <CheckCircle className='size-4 text-green-600 dark:text-green-400' />
          ) : (
            <XCircle className='size-4' />
          )}
          <AlertTitle>
            {isApproved ? 'Approved' : 'Rejected'}
          </AlertTitle>
          <AlertDescription>
            This document has been reviewed
          </AlertDescription>
        </Alert>

        {reviewMessage && (
          <div
            className={`rounded-md border-l-2 bg-muted/50 py-2 pr-3 pl-3 ${
              isApproved
                ? 'border-l-green-600 dark:border-l-green-400'
                : 'border-l-destructive'
            }`}
          >
            <p className='mb-1 text-xs font-medium text-muted-foreground'>
              {isApproved ? 'Approval Note' : 'Rejection Reason'}
            </p>
            <p className='text-sm'>{reviewMessage}</p>
          </div>
        )}
      </div>
    );
  }

  // Pending / Reviewable state — action form
  const isDisabled = isPending || !isReviewable;
  const canReject = !isDisabled && comments.trim().length > 0;

  return (
    <div className='rounded-lg border bg-card p-4 shadow-xs'>
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <h3 className='text-sm font-semibold'>Review Verdict</h3>
          {document.status && (
            <Badge variant='warning' className='gap-1 leading-none'>
              <Clock className='size-3' />
              {document.status}
            </Badge>
          )}
        </div>

        <Textarea
          placeholder='Add notes or reason for rejection...'
          className='min-h-24 resize-none'
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          disabled={isDisabled}
        />

        <p className='text-xs text-muted-foreground'>
          A reason is required for rejection
        </p>

        <div className='grid grid-cols-2 gap-2'>
          <Button onClick={handleApprove} disabled={isDisabled}>
            <CheckCircle className='mr-2 size-4' />
            {isPending ? 'Approving...' : 'Approve'}
          </Button>
          <Button variant='destructive' onClick={handleReject} disabled={!canReject}>
            <XCircle className='mr-2 size-4' />
            {isPending ? 'Rejecting...' : 'Reject'}
          </Button>
        </div>
      </div>
    </div>
  );

  function handleApprove() {
    startTransition(async () => {
      try {
        await approveTestResult(applicationId, comments || undefined);
        toast.success('Document approved successfully');
        setComments('');
        onSuccess?.();
      } catch {
        toast.error('Failed to approve document');
      }
    });
  }

  function handleReject() {
    if (!comments.trim()) return;
    startTransition(async () => {
      try {
        await rejectTestResult(applicationId, comments);
        toast.success('Document rejected');
        setComments('');
        onSuccess?.();
      } catch {
        toast.error('Failed to reject document');
      }
    });
  }
}
