'use client';

import { Calendar, File, FileType, User } from 'lucide-react';

import type { ReviewDocument } from '../../../_lib/type';

interface DocumentMetadataProps {
  document: ReviewDocument | null;
}

function formatFileSize(bytes?: number): string {
  if (!bytes) return 'Unknown';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(dateString?: string): string {
  if (!dateString) return 'Unknown';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Unknown';
  }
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
  if (!document) {
    return (
      <div className='text-sm text-muted-foreground'>
        <p>No document selected</p>
      </div>
    );
  }

  return (
    <div className='space-y-3'>
      <h4 className='text-sm font-medium'>Document Details</h4>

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
            <span>{formatDate(document.uploadedAt)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
