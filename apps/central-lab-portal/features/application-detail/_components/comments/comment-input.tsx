'use client';

import { useState } from 'react';

import { SendHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';

import type { PendingAttachment } from '../../types/comment';
import { EmojiTextarea } from './emoji-picker_update';

interface CommentInputProps {
  onSubmit: (content: string, attachments: PendingAttachment[]) => void;
  isSubmitting?: boolean;
  placeholder?: string;
}

export function CommentInput({
  onSubmit,
  isSubmitting,
  placeholder = 'Add your comment here...',
}: CommentInputProps) {
  const [content, setContent] = useState('');
  const [attachments, setAttachments] = useState<PendingAttachment[]>([]);

  const canSubmit =
    (content.trim().length > 0 || attachments.length > 0) && !isSubmitting;

  const handleSubmit = () => {
    if (!canSubmit) return;

    onSubmit(content.trim(), attachments);

    // Cleanup previews
    attachments.forEach((a) => {
      if (a.preview) URL.revokeObjectURL(a.preview);
    });

    setContent('');
    setAttachments([]);
  };

  // Handle submit shortcut (Ctrl+Enter)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className='space-y-2'>
      <EmojiTextarea
        value={content}
        onChange={setContent}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={isSubmitting}
        attachments={attachments}
        onAttachmentsChange={setAttachments}
      />

      <div className='flex justify-end'>
        <Button
          type='button'
          size='sm'
          onClick={handleSubmit}
          disabled={!canSubmit}
          title='Send (Ctrl+Enter)'
        >
          <SendHorizontal className='h-4 w-4' />
          <span className='ml-1.5'>Comment</span>
        </Button>
      </div>
    </div>
  );
}
