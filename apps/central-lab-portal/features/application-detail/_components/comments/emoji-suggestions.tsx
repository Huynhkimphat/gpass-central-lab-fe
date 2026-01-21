'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

import type { EmojiSuggestion } from './use-emoji-autocomplete';

// ============================================================================
// Types
// ============================================================================

interface EmojiSuggestionsProps {
  suggestions: EmojiSuggestion[];
  selectedIndex: number;
  onSelect: (emoji: EmojiSuggestion) => void;
  className?: string;
}

// ============================================================================
// Component
// ============================================================================

export function EmojiSuggestions({
  suggestions,
  selectedIndex,
  onSelect,
  className,
}: EmojiSuggestionsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const selectedRef = useRef<HTMLLIElement>(null);

  // Scroll selected item into view
  useEffect(() => {
    if (selectedRef.current && listRef.current) {
      selectedRef.current.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      });
    }
  }, [selectedIndex]);

  if (suggestions.length === 0) return null;

  return (
    <div
      className={cn(
        'absolute bottom-full left-0 z-50 mb-1 w-64 overflow-hidden rounded-md border bg-popover shadow-md',
        className
      )}
    >
      <ul ref={listRef} className='max-h-48 overflow-y-auto p-1'>
        {suggestions.map((emoji, index) => (
          <li
            key={`${emoji.char}-${emoji.name}`}
            ref={index === selectedIndex ? selectedRef : null}
          >
            <button
              type='button'
              onClick={() => onSelect(emoji)}
              onMouseEnter={() => {
                // Optional: update selected index on hover
              }}
              className={cn(
                'flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors',
                index === selectedIndex
                  ? 'bg-accent text-accent-foreground'
                  : 'hover:bg-accent/50'
              )}
            >
              <span className='text-lg'>{emoji.char}</span>
              <span className='truncate text-muted-foreground'>:{emoji.name}:</span>
            </button>
          </li>
        ))}
      </ul>
      <div className='border-t px-2 py-1 text-xs text-muted-foreground'>
        <kbd className='rounded bg-muted px-1'>↑↓</kbd> navigate{' '}
        <kbd className='rounded bg-muted px-1'>↵</kbd> select{' '}
        <kbd className='rounded bg-muted px-1'>esc</kbd> close
      </div>
    </div>
  );
}
