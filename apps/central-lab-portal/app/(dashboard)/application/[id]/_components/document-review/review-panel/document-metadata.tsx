'use client';

import { Calendar, CalendarCheck, File, FileType, User } from 'lucide-react';

import { REVIEWED_STATUSES } from '@/app/(dashboard)/application/_lib/config';
import useFormatDate from '@/hooks/use-format-date';
import { formatFileSize } from '@/utils/number';

import { ReviewDocument } from '../../../_lib/type';

interface DocumentMetadataProps {
  document: ReviewDocument | null;
}

function getFileTypeLabel(fileType: string): string {
  switch (fileType) {
    case 'pdf':
      return 'PDF Document';
    case 'image':
      return 'Image';
    case 'csv':
      return 'CSV Spreadsheet';
    default:
      return 'Unknown';
  }
}

export function DocumentMetadata({ document }: DocumentMetadataProps) {
  const { formatDateTime } = useFormatDate();
  const isReviewed = document?.status && REVIEWED_STATUSES.includes(document.status);

  if (!document) {
    return null;
  }

  return (
    <div className='space-y-2 text-sm'>
        <div className='flex items-center gap-2 text-muted-foreground'>
          <File className='size-4' />
          <span className='truncate' title={document.fileName}>
            {document.fileName}
          </span>
        </div>

        <div className='flex items-center gap-2 text-muted-foreground'>
          <FileType className='size-4' />
          <span>{getFileTypeLabel(document.fileType)}</span>
          {document.fileSize && (
            <span className='text-xs'>({formatFileSize(document.fileSize)})</span>
          )}
        </div>

        {document.uploadedBy && (
          <div className='flex items-center gap-2 text-muted-foreground'>
            <User className='size-4' />
            <span>{document.uploadedBy}</span>
          </div>
        )}

        {document.uploadedAt && (
          <div className='flex items-center gap-2 text-muted-foreground'>
            <Calendar className='size-4' />
            <span>Uploaded: {formatDateTime(document.uploadedAt)}</span>
          </div>
        )}

        {document.updatedAt && isReviewed && (
          <div className='flex items-center gap-2 text-muted-foreground'>
            <CalendarCheck className='size-4' />
            <span>Reviewed: {formatDateTime(document.updatedAt)}</span>
          </div>
        )}
    </div>
  );
}
