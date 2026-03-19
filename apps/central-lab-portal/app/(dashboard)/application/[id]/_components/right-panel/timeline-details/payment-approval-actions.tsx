'use client';

import { useTransition } from 'react';

import { toast } from 'sonner';

import { updatePaymentStatus } from '@/app/(dashboard)/application/[id]/_lib/actions';
import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

interface PaymentApprovalActionsProps {
  applicationId: string;
}

export function PaymentApprovalActions({ applicationId }: PaymentApprovalActionsProps) {
  const [isPending, startTransition] = useTransition();

  const handleApprove = () => {
    startTransition(async () => {
      try {
        await updatePaymentStatus(applicationId, ApplicationStatus.NEW);
        toast.success('Payment approved successfully');
      } catch {
        toast.error('Failed to approve payment');
      }
    });
  };

  const handleReject = () => {
    startTransition(async () => {
      try {
        await updatePaymentStatus(applicationId, ApplicationStatus.PAYMENT_REJECTED);
        toast.success('Payment rejected successfully');
      } catch {
        toast.error('Failed to reject payment');
      }
    });
  };

  return (
    <div className='flex items-center gap-2 mt-4'>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button className='flex-1' size='sm' disabled={isPending}>
              Approve
            </Button>
          }
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Approve Payment</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to approve this payment? This will update the
              application status to "New".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleApprove} disabled={isPending}>
              {isPending ? 'Processing...' : 'Confirm Approve'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              className='flex-1'
              variant='destructive'
              size='sm'
              disabled={isPending}
            >
              Reject
            </Button>
          }
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject Payment</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to reject this payment? The user will be notified to
              re-submit the payment proof.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant='destructive'
              onClick={handleReject}
              disabled={isPending}
            >
              {isPending ? 'Processing...' : 'Confirm Reject'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
