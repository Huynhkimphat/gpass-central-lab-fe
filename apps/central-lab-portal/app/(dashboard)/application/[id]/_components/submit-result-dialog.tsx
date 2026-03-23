'use client';

import { useState, useTransition } from 'react';

import { PdfFileUploader, type PendingPdfFile } from '@dt/pdf-upload';
import { Calendar, Hash, MapPin, Send, User, X } from 'lucide-react';
import { toast } from 'sonner';

import {
  submitTestResult,
  updateApplicationStatus,
  uploadCommentFile,
} from '@/app/(dashboard)/application/[id]/_lib/actions';
import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';
import type { ApplicationData } from '@/app/(dashboard)/application/_lib/type';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import useFormatDate from '@/hooks/use-format-date';

interface SubmitResultDialogProps {
  application: ApplicationData;
}

function ApplicationMetadata({ application }: { application: ApplicationData }) {
  const { formatDate } = useFormatDate();
  const user = application?.userCreated?.data;

  return (
    <div className='space-y-2 text-sm'>
      <div className='flex items-center gap-2 text-muted-foreground'>
        <Hash className='size-4 shrink-0' />
        <span className='truncate'>{application.number}</span>
      </div>

      {application.labBranch && (
        <div className='flex items-center gap-2 text-muted-foreground'>
          <MapPin className='size-4 shrink-0' />
          <span>{application.labBranch}</span>
        </div>
      )}

      {user?.firstName && (
        <div className='flex items-center gap-2 text-muted-foreground'>
          <User className='size-4 shrink-0' />
          <span>{user.firstName}</span>
        </div>
      )}

      {application.createdAt && (
        <div className='flex items-center gap-2 text-muted-foreground'>
          <Calendar className='size-4 shrink-0' />
          <span>{formatDate(application.createdAt)}</span>
        </div>
      )}
    </div>
  );
}

export function SubmitResultDialog({ application }: SubmitResultDialogProps) {
  const [open, setOpen] = useState(false);
  const [pdfFiles, setPdfFiles] = useState<PendingPdfFile[]>([]);
  const [notes, setNotes] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    // Clear state when dialog closes
    if (!isOpen) {
      setPdfFiles([]);
      setNotes('');
    }
  };

  const uploadAttachments = async (): Promise<string[]> => {
    if (pdfFiles.length === 0) return [];

    const uploadPromises = pdfFiles.map(async (attachment) => {
      const formData = new FormData();
      formData.append('file', attachment.file);
      return uploadCommentFile(formData);
    });

    return Promise.all(uploadPromises);
  };

  const handleSubmit = () => {
    startTransition(async () => {
      try {
        const fileIds = await uploadAttachments();
        await submitTestResult(application.id, fileIds, notes || undefined);
        await updateApplicationStatus(application.id, ApplicationStatus.COMPLETED);
        toast.success('Result submitted successfully');
        handleOpenChange(false);
      } catch {
        toast.error('Failed to submit result');
      }
    });
  };

  const handleCancel = () => {
    handleOpenChange(false);
  };

  const hasFiles = pdfFiles.length > 0;
  const canSubmit = hasFiles && !isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button className='flex-1'>
            <Send className='size-5' />
            Submit Result
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle className='text-lg'>Submit Result</DialogTitle>
          <DialogDescription>
            Review and submit the test result. Add optional notes or provide a reason for
            rejection.
          </DialogDescription>
        </DialogHeader>

        <ApplicationMetadata application={application} />

        <Separator />

        <div className='min-w-0 space-y-2 overflow-hidden'>
          <h3 className='text-sm font-medium'>
            Attach Result Documents <span className='text-destructive'>*</span>
          </h3>
          <PdfFileUploader
            files={pdfFiles}
            onFilesChange={setPdfFiles}
            onError={toast.error}
            onWarning={toast.warning}
            maxFiles={1}
          />
        </div>

        <Separator />

        <div className='space-y-4'>
          <Textarea
            placeholder='Add optional notes...'
            className='min-h-20 resize-none'
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            disabled={isPending}
          />

          <div className='flex gap-2'>
            <Button
              variant='outline'
              className='flex-1'
              onClick={handleCancel}
              disabled={isPending}
            >
              <X className='mr-2 size-4' />
              Cancel
            </Button>
            <Button className='flex-1' onClick={handleSubmit} disabled={!canSubmit}>
              <Send className='mr-2 size-4' />
              {isPending ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
