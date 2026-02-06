'use client';

import { useState } from 'react';

import { PdfFileUploader, type PendingPdfFile } from '@dt/pdf-upload';
import { Calendar, Hash, MapPin, Send, User } from 'lucide-react';
import { toast } from 'sonner';

import type { ReviewDocument } from '@/app/(dashboard)/application/[id]/_lib/type';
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
import useFormatDate from '@/hooks/use-format-date';

import { ReviewActions } from './document-review/review-panel/review-actions';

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

  const reviewDocument: ReviewDocument = {
    id: application.id,
    fileName: application.number,
    fileUrl: '',
    fileType: 'unknown',
    status: application.status,
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    // Clear files when dialog closes
    if (!isOpen) {
      setPdfFiles([]);
    }
  };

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
          <h3 className='text-sm font-medium'>Attach Result Documents</h3>
          <PdfFileUploader
            files={pdfFiles}
            onFilesChange={setPdfFiles}
            onError={toast.error}
            onWarning={toast.warning}
            maxFiles={1}
          />
        </div>

        <Separator />

        <ReviewActions
          applicationId={application.id}
          document={reviewDocument}
          attachments={pdfFiles}
          onSuccess={() => handleOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
