'use client';
'use memo';

import { useRef, useState } from 'react';

import { ImageIcon, SendHorizontal } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import {
  ACCEPTED_IMAGE_EXTENSIONS,
  ACCEPTED_IMAGE_TYPES,
  MAX_ATTACHMENT_SIZE,
  MAX_COMMENT_LENGTH,
} from '../../config';
import type { PendingAttachment } from '../../types/comment';
import { CommentAttachments } from './comment-attachments';
import { EmojiSuggestions } from './emoji-suggestions';
import { useEmojiAutocomplete } from './use-emoji-autocomplete';

// ============================================================================
// Types
// ============================================================================

interface CommentInputProps {
  onSubmit: (content: string, attachments: PendingAttachment[]) => void;
  isSubmitting?: boolean;
  placeholder?: string;
}

// ============================================================================
// File Validation Helper
// ============================================================================

function validateFiles(files: FileList | File[]): File[] {
  const validFiles: File[] = [];

  Array.from(files).forEach((file) => {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error(`${file.name}: Only PNG and JPG images are allowed.`);
      return;
    }
    if (file.size > MAX_ATTACHMENT_SIZE) {
      toast.error(`${file.name}: File size exceeds 5MB limit.`);
      return;
    }
    validFiles.push(file);
  });

  return validFiles;
}

function createPendingAttachments(files: File[]): PendingAttachment[] {
  return files.map((file) => ({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    file,
    preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
  }));
}

// ============================================================================
// Toolbar Component
// ============================================================================

interface ToolbarProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

function Toolbar({ onFilesSelected, disabled }: ToolbarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files?.length) return;

    const validFiles = validateFiles(files);
    if (validFiles.length > 0) {
      onFilesSelected(validFiles);
    }

    // Reset for re-selecting same file
    event.target.value = '';
  };

  return (
    <div className='flex items-center gap-0.5'>
      <input
        ref={inputRef}
        type='file'
        accept={ACCEPTED_IMAGE_EXTENSIONS}
        multiple
        className='hidden'
        onChange={handleFileChange}
        disabled={disabled}
      />
      <Button
        type='button'
        variant='ghost'
        size='icon-sm'
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
        title='Attach image (drag & drop supported)'
      >
        <ImageIcon className='h-4 w-4' />
      </Button>
    </div>
  );
}

// ============================================================================
// Character Counter Component
// ============================================================================

interface CharacterCounterProps {
  current: number;
  max: number;
}

function CharacterCounter({ current, max }: CharacterCounterProps) {
  if (current === 0) return null;

  const isNearLimit = current > max * 0.9;
  const isOverLimit = current >= max;

  return (
    <span
      className={cn(
        'text-xs tabular-nums transition-colors',
        isOverLimit
          ? 'text-destructive'
          : isNearLimit
            ? 'text-warning'
            : 'text-muted-foreground'
      )}
    >
      {current}/{max}
    </span>
  );
}

// ============================================================================
// Drop Zone Overlay Component
// ============================================================================

function DropZoneOverlay() {
  return (
    <div className='absolute inset-0 z-10 flex items-center justify-center rounded-lg border-2 border-dashed border-primary bg-primary/5'>
      <div className='flex flex-col items-center gap-2 text-primary'>
        <ImageIcon className='h-8 w-8' />
        <span className='text-sm font-medium'>Drop images here</span>
      </div>
    </div>
  );
}

// ============================================================================
// Main CommentInput Component
// ============================================================================

export function CommentInput({
  onSubmit,
  isSubmitting,
  placeholder = 'Add your comment here...',
}: CommentInputProps) {
  const [content, setContent] = useState('');
  const [attachments, setAttachments] = useState<PendingAttachment[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const dragCounterRef = useRef(0);

  // Emoji autocomplete
  const emojiAutocomplete = useEmojiAutocomplete();

  const canSubmit =
    (content.trim().length > 0 || attachments.length > 0) && !isSubmitting;

  // Handlers
  const handleFilesSelected = (files: File[]) => {
    const newAttachments = createPendingAttachments(files);
    setAttachments((prev) => [...prev, ...newAttachments]);
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => {
      const attachment = prev.find((a) => a.id === id);
      if (attachment?.preview) {
        URL.revokeObjectURL(attachment.preview);
      }
      return prev.filter((a) => a.id !== id);
    });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const cursorPosition = e.target.selectionStart;
    setContent(newValue);
    emojiAutocomplete.handleInputChange(newValue, cursorPosition);
  };

  const handleEmojiSelect = (emoji: {
    name: string;
    char: string;
    keywords: string[];
  }) => {
    const newContent = emojiAutocomplete.selectEmoji(emoji, content);
    if (newContent !== null) {
      setContent(newContent);
      // Focus and set cursor after emoji
      requestAnimationFrame(() => {
        const textarea = textareaRef.current;
        if (textarea) {
          textarea.focus();
        }
      });
    }
  };

  const handleSubmit = () => {
    if (!canSubmit) return;

    onSubmit(content.trim(), attachments);

    // Cleanup previews
    attachments.forEach((a) => {
      if (a.preview) URL.revokeObjectURL(a.preview);
    });

    setContent('');
    setAttachments([]);
    emojiAutocomplete.close();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Handle emoji autocomplete keyboard navigation
    if (emojiAutocomplete.state.isOpen) {
      const handled = emojiAutocomplete.handleKeyDown(event);
      if (handled) {
        // If Enter or Tab was pressed, select the emoji
        if (event.key === 'Enter' || event.key === 'Tab') {
          const selectedEmoji =
            emojiAutocomplete.state.suggestions[emojiAutocomplete.state.selectedIndex];
          if (selectedEmoji) {
            handleEmojiSelect(selectedEmoji);
          }
        }
        return;
      }
    }

    // Handle submit shortcut
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleSubmit();
    }
  };

  // Drag & Drop handlers
  const handleDragEnter = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current++;
    if (event.dataTransfer.types.includes('Files')) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current--;
    if (dragCounterRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current = 0;
    setIsDragging(false);

    const files = event.dataTransfer.files;
    if (files?.length) {
      const validFiles = validateFiles(files);
      if (validFiles.length > 0) {
        handleFilesSelected(validFiles);
      }
    }
  };

  return (
    <div
      className={cn(
        'relative rounded-lg border bg-background shadow-2xl transform transition-shadow',
        'focus-within:ring-3 focus-within:ring-ring/50'
      )}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {isDragging && <DropZoneOverlay />}

      {/* Textarea with Emoji Suggestions */}
      <div className='relative p-3'>
        {/* Emoji Suggestions Dropdown */}
        {emojiAutocomplete.state.isOpen && (
          <EmojiSuggestions
            suggestions={emojiAutocomplete.state.suggestions}
            selectedIndex={emojiAutocomplete.state.selectedIndex}
            onSelect={handleEmojiSelect}
          />
        )}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          maxLength={MAX_COMMENT_LENGTH}
          disabled={isSubmitting}
          rows={2}
          className='w-full resize-none bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50'
        />
      </div>

      {/* Attachments Preview */}
      {attachments.length > 0 && (
        <div className='border-t'>
          <CommentAttachments
            attachments={attachments}
            onRemove={handleRemoveAttachment}
          />
        </div>
      )}

      {/* Bottom Bar */}
      <div className='flex items-center justify-between border-t px-2 py-1.5'>
        <div className='flex items-center gap-2'>
          <Toolbar onFilesSelected={handleFilesSelected} disabled={isSubmitting} />
          <span className='text-xs text-muted-foreground'>
            Type <kbd className='rounded bg-muted px-1'>:</kbd> for emoji
          </span>
        </div>

        <div className='flex items-center gap-3'>
          <CharacterCounter current={content.length} max={MAX_COMMENT_LENGTH} />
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
    </div>
  );
}
