'use client';

import { useState, useTransition } from 'react';

import { CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

import { approveTestResult, rejectTestResult } from '../../../_lib/actions';
import type { ReviewDocument } from '../../../_lib/type';

interface ReviewActionsProps {
  document: ReviewDocument | null;
  applicationId: string;
}

export function ReviewActions({ document, applicationId }: ReviewActionsProps) {
  const [comments, setComments] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleApprove = () => {
    startTransition(async () => {
      try {
        await approveTestResult(applicationId, comments || undefined);
        toast.success('Document approved successfully');
      } catch {
        toast.error('Failed to approve document');
      }

      setComments('');
    });
  };

  const handleReject = () => {
    if (!comments.trim()) {
      return;
    }
    startTransition(async () => {
      try {
        await rejectTestResult(applicationId, comments);
        toast.success('Document rejected');
      } catch {
        toast.error('Failed to reject document');
      }

      setComments('');
    });
  };

  const isDisabled = !document || isPending;
  const canReject = !isDisabled && comments.trim().length > 0;

  return (
    <div className='space-y-4'>
      <h3 className='font-semibold'>Review Verdict</h3>

      <Textarea
        placeholder='Add notes or reason for rejection...'
        className='min-h-[120px] resize-none'
        value={comments}
        onChange={(e) => setComments(e.target.value)}
        disabled={isDisabled}
      />

      <div className='grid grid-cols-2 gap-2'>
        <Button
          className='bg-green-600 hover:bg-green-700'
          onClick={handleApprove}
          disabled={isDisabled}
        >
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
