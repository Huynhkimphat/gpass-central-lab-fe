'use client';

import { useCallback, useRef, useState } from 'react';

import { FileText, Upload, X } from 'lucide-react';

import {
  ACCEPTED_PDF_EXTENSIONS,
  ACCEPTED_PDF_TYPES,
  MAX_PDF_FILES,
  MAX_PDF_SIZE,
} from '../lib/config';
import { cn, formatFileSize } from '../lib/utils';
import type { PdfFileUploaderProps, PendingPdfFile } from '../types';

function createPendingFile(file: File): PendingPdfFile {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    file,
  };
}

export function PdfFileUploader({
  files,
  onFilesChange,
  onError,
  onWarning,
  disabled,
  maxFiles = MAX_PDF_FILES,
  maxSize = MAX_PDF_SIZE,
  dropzoneText,
  className,
}: PdfFileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const allowMultiple = maxFiles > 1;

  const maxSizeMB = Math.round(maxSize / (1024 * 1024));

  const validateAndAddFiles = useCallback(
    (newFiles: FileList | File[]) => {
      const fileArray = Array.from(newFiles);
      const validFiles: PendingPdfFile[] = [];
      const errors: string[] = [];

      // Check if adding these files would exceed the limit
      const remainingSlots = maxFiles - files.length;
      if (remainingSlots <= 0) {
        onError?.(`Maximum ${maxFiles} file${maxFiles > 1 ? 's' : ''} allowed`);
        return;
      }

      const filesToProcess = fileArray.slice(0, remainingSlots);
      if (fileArray.length > remainingSlots && maxFiles > 1) {
        onWarning?.(`Only ${remainingSlots} more file(s) can be added`);
      }

      filesToProcess.forEach((file) => {
        if (!ACCEPTED_PDF_TYPES.includes(file.type)) {
          errors.push(`${file.name}: Only PDF files are allowed`);
          return;
        }

        if (file.size > maxSize) {
          errors.push(`${file.name}: File size exceeds ${maxSizeMB}MB limit`);
          return;
        }

        // Check for duplicate file names
        const isDuplicate = files.some((f) => f.file.name === file.name);
        if (isDuplicate) {
          errors.push(`${file.name}: File already added`);
          return;
        }

        validFiles.push(createPendingFile(file));
      });

      if (errors.length > 0) {
        errors.forEach((error) => onError?.(error));
      }

      if (validFiles.length > 0) {
        onFilesChange([...files, ...validFiles]);
      }
    },
    [files, onFilesChange, onError, onWarning, maxFiles, maxSize, maxSizeMB]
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

  const titleText =
    dropzoneText?.title ?? `Drop PDF ${allowMultiple ? 'files' : 'file'} here or`;
  const browseText = dropzoneText?.browse ?? 'browse';
  const subtitleText =
    dropzoneText?.subtitle ??
    (allowMultiple
      ? `Max ${maxFiles} files, up to ${maxSizeMB}MB each`
      : `Max ${maxSizeMB}MB`);

  return (
    <div className={cn('w-full space-y-3 overflow-hidden', className)}>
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
          {titleText}{' '}
          <span className='text-primary underline-offset-2 hover:underline'>
            {browseText}
          </span>
        </p>
        <p className='mt-1 text-xs text-muted-foreground'>{subtitleText}</p>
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
              <button
                type='button'
                onClick={() => handleRemoveFile(attachment.id)}
                disabled={disabled}
                className={cn(
                  'inline-flex size-8 shrink-0 items-center justify-center rounded-md transition-colors',
                  'hover:bg-muted hover:text-foreground',
                  'disabled:pointer-events-none disabled:opacity-50'
                )}
              >
                <X className='size-4' />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
