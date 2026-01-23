'use client';

import { useRef } from 'react';

import { Paperclip } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';

import {
  ACCEPTED_IMAGE_EXTENSIONS,
  ACCEPTED_IMAGE_TYPES,
  MAX_ATTACHMENT_SIZE,
} from '../../_lib/config';

interface FileAttachmentButtonProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

export function FileAttachmentButton({
  onFilesSelected,
  disabled,
}: FileAttachmentButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const validFiles: File[] = [];
    const errors: string[] = [];

    Array.from(files).forEach((file) => {
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        errors.push(
          `${file.name}: Invalid file type. Only PNG and JPG images are allowed.`
        );
        return;
      }

      if (file.size > MAX_ATTACHMENT_SIZE) {
        errors.push(`${file.name}: File size exceeds 5MB limit.`);
        return;
      }

      validFiles.push(file);
    });

    if (errors.length > 0) {
      errors.forEach((error) => toast.error(error));
    }

    if (validFiles.length > 0) {
      onFilesSelected(validFiles);
    }

    // Reset input value to allow selecting the same file again
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type='file'
        accept={ACCEPTED_IMAGE_EXTENSIONS}
        multiple
        className='hidden'
        onChange={handleChange}
        disabled={disabled}
      />
      <Button
        type='button'
        variant='ghost'
        size='icon-sm'
        onClick={handleClick}
        disabled={disabled}
        title='Attach image'
      >
        <Paperclip className='h-4 w-4' />
      </Button>
    </>
  );
}
