'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import { ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { DEFAULT_EMOJI_KEYS } from '../../_hooks/use-github-emojis';
import {
  ACCEPTED_IMAGE_EXTENSIONS,
  ACCEPTED_IMAGE_TYPES,
  MAX_ATTACHMENT_SIZE,
  MAX_COMMENT_LENGTH,
} from '../../_lib/config';
import { EMOJI_MAP } from '../../_lib/emojis';
import type { PendingAttachment } from '../../_lib/type';
import { CommentAttachments } from './comment-attachments';

// ============================================================================
// Types
// ============================================================================

interface EmojiTextareaProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  attachments: PendingAttachment[];
  onAttachmentsChange: (attachments: PendingAttachment[]) => void;
  maxLength?: number;
  rows?: number;
  className?: string;
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>;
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
// Main EmojiTextarea Component
// ============================================================================

export function EmojiTextarea({
  value,
  onChange,
  onKeyDown,
  placeholder = 'Add your comment here...',
  disabled,
  attachments,
  onAttachmentsChange,
  maxLength = MAX_COMMENT_LENGTH,
  rows = 1,
  className,
  textareaRef: externalTextareaRef,
}: EmojiTextareaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragCounterRef = useRef(0);
  const internalTextareaRef = useRef<HTMLTextAreaElement>(null);
  const textareaRef = externalTextareaRef || internalTextareaRef;
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Emoji picker state
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [colonPosition, setColonPosition] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch GitHub emojis
  // const { emojis } = useGitHubEmojis();

  // Filter emojis based on search query
  const filteredEmojis = useMemo(() => {
    const emojiEntries = Object.entries(EMOJI_MAP);
    if (!searchQuery) {
      return DEFAULT_EMOJI_KEYS.filter((key) => EMOJI_MAP[key]).map(
        (key) => [key, EMOJI_MAP[key]] as [string, string]
      );
    }
    return emojiEntries
      .filter(([key]) => key.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 10);
  }, [EMOJI_MAP, searchQuery]);

  // Handlers
  const handleFilesSelected = (files: File[]) => {
    const newAttachments = createPendingAttachments(files);
    onAttachmentsChange([...attachments, ...newAttachments]);
  };

  const handleRemoveAttachment = (id: string) => {
    const attachment = attachments.find((a) => a.id === id);
    if (attachment?.preview) {
      URL.revokeObjectURL(attachment.preview);
    }
    onAttachmentsChange(attachments.filter((a) => a.id !== id));
  };

  // Handle textarea input with emoji detection
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const cursorPos = e.target.selectionStart;

    onChange(newValue);

    // Check if user typed ":"
    const beforeCursor = newValue.slice(0, cursorPos);
    const lastColonIndex = beforeCursor.lastIndexOf(':');

    if (lastColonIndex !== -1) {
      const afterColon = beforeCursor.slice(lastColonIndex + 1);

      // Check if there's no space after colon (valid emoji syntax)
      if (!afterColon.includes(' ') && afterColon.length >= 0) {
        setColonPosition(lastColonIndex);
        setSearchQuery(afterColon);
        setShowSuggestions(true);
        setSelectedIndex(0);
        return;
      }
    }

    setShowSuggestions(false);
  };

  // Insert emoji character at cursor position
  const insertEmoji = (emojiKey: string) => {
    if (!textareaRef.current || colonPosition === null) return;

    const textBeforeColon = value.slice(0, colonPosition);
    // Skip the colon and the search query that was typed
    const textAfterSearch = value.slice(colonPosition + 1 + searchQuery.length);

    // Insert actual emoji character instead of shortcode
    const emoji = EMOJI_MAP[emojiKey] || `:${emojiKey}:`;
    // Only add space if the next character isn't already a space
    const needsSpace = textAfterSearch.length === 0 || textAfterSearch[0] !== ' ';
    const newValue = textBeforeColon + emoji + (needsSpace ? ' ' : '') + textAfterSearch;
    onChange(newValue);

    // Set cursor position after emoji (and space if added)
    const newCursorPos = colonPosition + emoji.length + (needsSpace ? 1 : 0);
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 0);

    setShowSuggestions(false);
    setColonPosition(null);
    setSearchQuery('');
  };

  // Handle keyboard navigation for emoji picker
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (showSuggestions && filteredEmojis.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredEmojis.length - 1 ? prev + 1 : prev));
        return;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
        return;
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        const [key] = filteredEmojis[selectedIndex];
        insertEmoji(key);
        return;
      } else if (e.key === 'Escape') {
        setShowSuggestions(false);
        return;
      }
    }

    // Call external onKeyDown handler
    onKeyDown?.(e);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        !textareaRef.current?.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [textareaRef]);

  // Auto-scroll selected item into view
  useEffect(() => {
    if (showSuggestions && suggestionsRef.current) {
      const selectedElement = suggestionsRef.current.children[
        selectedIndex
      ] as HTMLElement;
      selectedElement?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex, showSuggestions]);

  // Auto-resize textarea based on content
  const handleAutoResize = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const textarea = e.currentTarget;
    textarea.style.height = 'auto';
    const minHeight = rows * 24;
    const maxHeight = 100;
    textarea.style.height = `${Math.min(Math.max(textarea.scrollHeight, minHeight), maxHeight)}px`;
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
        'relative rounded-lg border bg-background shadow transform transition-shadow',
        'focus-within:ring-3 focus-within:ring-ring/50',
        className
      )}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {isDragging && <DropZoneOverlay />}

      {/* Textarea with Emoji Suggestions */}
      <div className='relative p-3'>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleContentChange}
          onInput={handleAutoResize}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          rows={rows}
          className='w-full resize-none overflow-y-auto bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50'
        />

        {/* Emoji Suggestions Dropdown */}
        {showSuggestions && filteredEmojis.length > 0 && (
          <div
            ref={suggestionsRef}
            className='absolute bottom-full left-0 z-50 mb-1 w-64 max-h-72 overflow-y-auto rounded-md border border-border bg-popover shadow-lg'
          >
            {filteredEmojis.map(([key, emojiValue], index) => (
              <button
                key={key}
                type='button'
                onClick={() => insertEmoji(key)}
                className={cn(
                  'w-full px-2 py-1.5 text-left flex items-center gap-2 text-sm',
                  index === selectedIndex ? 'bg-accent' : 'hover:bg-accent'
                )}
              >
                <span className='w-5 h-5 flex items-center justify-center text-base'>
                  {emojiValue}
                </span>
                <span className='text-muted-foreground'>:{key}:</span>
              </button>
            ))}
          </div>
        )}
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
      <div className='flex items-center justify-between border-t px-2 py-1'>
        <div className='flex items-center gap-2'>
          <Toolbar onFilesSelected={handleFilesSelected} disabled={disabled} />
          <span className='text-xs text-muted-foreground'>
            Type <kbd className='rounded bg-muted px-1'>:</kbd> for emoji
          </span>
        </div>

        <CharacterCounter current={value.length} max={maxLength} />
      </div>
    </div>
  );
}
