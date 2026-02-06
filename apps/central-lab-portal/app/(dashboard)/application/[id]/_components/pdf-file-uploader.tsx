'use client';

import { useCallback, useRef, useState } from 'react';

import { FileText, Upload, X } from 'lucide-react';
import { toast } from 'sonner';

import type { PendingAttachment } from '@/app/(dashboard)/application/[id]/_lib/type';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import {
  ACCEPTED_PDF_EXTENSIONS,
  ACCEPTED_PDF_TYPES,
  MAX_PDF_FILES,
  MAX_PDF_SIZE,
} from '../_lib/config';

interface PdfFileUploaderProps {
  files: PendingAttachment[];
  onFilesChange: (files: PendingAttachment[]) => void;
  disabled?: boolean;
  maxFiles?: number;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function createPendingAttachment(file: File): PendingAttachment {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    file,
  };
}

export function PdfFileUploader({
  files,
  onFilesChange,
  disabled,
  maxFiles = MAX_PDF_FILES,
}: PdfFileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const allowMultiple = maxFiles > 1;

  const validateAndAddFiles = useCallback(
    (newFiles: FileList | File[]) => {
      const fileArray = Array.from(newFiles);
      const validFiles: PendingAttachment[] = [];
      const errors: string[] = [];

      // Check if adding these files would exceed the limit
      const remainingSlots = maxFiles - files.length;
      if (remainingSlots <= 0) {
        toast.error(`Maximum ${maxFiles} file${maxFiles > 1 ? 's' : ''} allowed`);
        return;
      }

      const filesToProcess = fileArray.slice(0, remainingSlots);
      if (fileArray.length > remainingSlots && maxFiles > 1) {
        toast.warning(`Only ${remainingSlots} more file(s) can be added`);
      }

      filesToProcess.forEach((file) => {
        if (!ACCEPTED_PDF_TYPES.includes(file.type)) {
          errors.push(`${file.name}: Only PDF files are allowed`);
          return;
        }

        if (file.size > MAX_PDF_SIZE) {
          errors.push(`${file.name}: File size exceeds 10MB limit`);
          return;
        }

        // Check for duplicate file names
        const isDuplicate = files.some((f) => f.file.name === file.name);
        if (isDuplicate) {
          errors.push(`${file.name}: File already added`);
          return;
        }

        validFiles.push(createPendingAttachment(file));
      });

      if (errors.length > 0) {
        errors.forEach((error) => toast.error(error));
      }

      if (validFiles.length > 0) {
        onFilesChange([...files, ...validFiles]);
      }
    },
    [files, onFilesChange]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      if (disabled) return;

      const droppedFiles = e.dataTransfer.files;
      if (droppedFiles.length > 0) {
        validateAndAddFiles(droppedFiles);
      }
    },
    [disabled, validateAndAddFiles]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = e.target.files;
      if (selectedFiles && selectedFiles.length > 0) {
        validateAndAddFiles(selectedFiles);
      }

      // Reset input to allow selecting the same file again
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    },
    [validateAndAddFiles]
  );

  const handleRemoveFile = useCallback(
    (fileId: string) => {
      onFilesChange(files.filter((f) => f.id !== fileId));
    },
    [files, onFilesChange]
  );

  const handleBrowseClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className='w-full space-y-3 overflow-hidden'>
      <input
        ref={inputRef}
        type='file'
        accept={ACCEPTED_PDF_EXTENSIONS}
        multiple={allowMultiple}
        className='hidden'
        onChange={handleFileInput}
        disabled={disabled}
      />

      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={disabled ? undefined : handleBrowseClick}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 transition-colors',
          isDragOver && 'border-primary bg-primary/5',
          !isDragOver && 'border-muted-foreground/25 hover:border-primary/50',
          disabled && 'cursor-not-allowed opacity-50'
        )}
      >
        <Upload className='mb-2 size-8 text-muted-foreground' />
        <p className='text-sm font-medium'>
          Drop PDF {allowMultiple ? 'files' : 'file'} here or{' '}
          <span className='text-primary underline-offset-2 hover:underline'>browse</span>
        </p>
        <p className='mt-1 text-xs text-muted-foreground'>
          {allowMultiple ? `Max ${maxFiles} files, up to 10MB each` : 'Max 10MB'}
        </p>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className='space-y-2'>
          {files.map((attachment) => (
            <div
              key={attachment.id}
              className='flex items-center gap-3 overflow-hidden rounded-md border bg-muted/30 px-3 py-2'
            >
              <FileText className='size-5 shrink-0 text-red-500' />
              <div className='min-w-0 flex-1 overflow-hidden'>
                <p className='truncate text-sm font-medium'>{attachment.file.name}</p>
                <p className='text-xs text-muted-foreground'>
                  {formatFileSize(attachment.file.size)}
                </p>
              </div>
              <Button
                type='button'
                variant='ghost'
                size='icon-sm'
                onClick={() => handleRemoveFile(attachment.id)}
                disabled={disabled}
                className='shrink-0'
              >
                <X className='size-4' />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
