'use client';

import { useState, useTransition } from 'react';

import { TestTube } from 'lucide-react';
import { toast } from 'sonner';

import { requestRetest } from '@/app/(dashboard)/application/[id]/_lib/actions';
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
import { Textarea } from '@/components/ui/textarea';

interface RequestRetestDialogProps {
  applicationId: string;
}

export function RequestRetestDialog({ applicationId }: RequestRetestDialogProps) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [isPending, startTransition] = useTransition();

  const canSubmit = reason.trim().length > 0 && !isPending;

  const handleSubmit = () => {
    if (!reason.trim()) return;

    startTransition(async () => {
      try {
        await requestRetest(applicationId, reason);
        toast.success('Re-test requested successfully');
        setReason('');
        setOpen(false);
      } catch {
        toast.error('Failed to request re-test');
      }
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button className='flex-1' variant='destructive'>
            <TestTube className='size-5' />
            Request Re-test
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Request Re-test</AlertDialogTitle>
          <AlertDialogDescription>
            This will send the application back for re-testing. Please provide a
            reason for the re-test request.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Textarea
          placeholder='Reason for requesting re-test...'
          className='min-h-30 resize-none'
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          disabled={isPending}
        />

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant='destructive'
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            {isPending ? 'Submitting...' : 'Request Re-test'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
