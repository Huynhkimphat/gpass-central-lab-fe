'use client';

import { useCallback, useMemo, useState } from 'react';

import emojiSearch from '@jukben/emoji-search';

// ============================================================================
// Types
// ============================================================================

export interface EmojiSuggestion {
  name: string;
  char: string;
  keywords: string[];
}

interface EmojiAutocompleteState {
  isOpen: boolean;
  suggestions: EmojiSuggestion[];
  selectedIndex: number;
  triggerPosition: { start: number; end: number } | null;
}

interface UseEmojiAutocompleteOptions {
  maxSuggestions?: number;
  minChars?: number;
}

interface UseEmojiAutocompleteReturn {
  state: EmojiAutocompleteState;
  handleInputChange: (value: string, cursorPosition: number) => void;
  handleKeyDown: (event: React.KeyboardEvent) => boolean;
  selectEmoji: (emoji: EmojiSuggestion, currentText: string) => string | null;
  close: () => void;
}

// ============================================================================
// Constants
// ============================================================================

const COLON_REGEX = /:([a-zA-Z0-9_+-]*)$/;
const DEFAULT_MAX_SUGGESTIONS = 8;
const DEFAULT_MIN_CHARS = 2;

// ============================================================================
// Hook
// ============================================================================

export function useEmojiAutocomplete(
  options: UseEmojiAutocompleteOptions = {}
): UseEmojiAutocompleteReturn {
  const { maxSuggestions = DEFAULT_MAX_SUGGESTIONS, minChars = DEFAULT_MIN_CHARS } = options;

  const [state, setState] = useState<EmojiAutocompleteState>({
    isOpen: false,
    suggestions: [],
    selectedIndex: 0,
    triggerPosition: null,
  });

  const handleInputChange = useCallback(
    (value: string, cursorPosition: number) => {
      // Get text before cursor
      const textBeforeCursor = value.slice(0, cursorPosition);

      // Check for colon trigger pattern
      const match = textBeforeCursor.match(COLON_REGEX);

      if (match) {
        const searchTerm = match[1];
        const triggerStart = cursorPosition - match[0].length;

        // Only search if we have enough characters
        if (searchTerm.length >= minChars) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const searchResults = emojiSearch(searchTerm) as any[];
          const results: EmojiSuggestion[] = searchResults
            .slice(0, maxSuggestions)
            .map((emoji) => ({
              name: emoji.name as string,
              char: emoji.char as string,
              keywords: (emoji.keywords || []) as string[],
            }));

          if (results.length > 0) {
            setState({
              isOpen: true,
              suggestions: results,
              selectedIndex: 0,
              triggerPosition: { start: triggerStart, end: cursorPosition },
            });
            return;
          }
        }

        // Show that we're in "typing mode" but no results yet
        if (searchTerm.length > 0 && searchTerm.length < minChars) {
          setState({
            isOpen: false,
            suggestions: [],
            selectedIndex: 0,
            triggerPosition: { start: triggerStart, end: cursorPosition },
          });
          return;
        }
      }

      // Close suggestions if no match
      setState({
        isOpen: false,
        suggestions: [],
        selectedIndex: 0,
        triggerPosition: null,
      });
    },
    [maxSuggestions, minChars]
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent): boolean => {
      if (!state.isOpen || state.suggestions.length === 0) {
        return false;
      }

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setState((prev) => ({
            ...prev,
            selectedIndex: (prev.selectedIndex + 1) % prev.suggestions.length,
          }));
          return true;

        case 'ArrowUp':
          event.preventDefault();
          setState((prev) => ({
            ...prev,
            selectedIndex:
              prev.selectedIndex === 0
                ? prev.suggestions.length - 1
                : prev.selectedIndex - 1,
          }));
          return true;

        case 'Enter':
        case 'Tab':
          event.preventDefault();
          return true; // Signal that selection should happen

        case 'Escape':
          event.preventDefault();
          setState({
            isOpen: false,
            suggestions: [],
            selectedIndex: 0,
            triggerPosition: null,
          });
          return true;

        default:
          return false;
      }
    },
    [state.isOpen, state.suggestions.length]
  );

  const selectEmoji = useCallback(
    (emoji: EmojiSuggestion, currentText: string): string | null => {
      if (!state.triggerPosition) return null;

      const { start, end } = state.triggerPosition;
      const newValue = currentText.slice(0, start) + emoji.char + currentText.slice(end);

      setState({
        isOpen: false,
        suggestions: [],
        selectedIndex: 0,
        triggerPosition: null,
      });

      return newValue;
    },
    [state.triggerPosition]
  );

  const close = useCallback(() => {
    setState({
      isOpen: false,
      suggestions: [],
      selectedIndex: 0,
      triggerPosition: null,
    });
  }, []);

  return useMemo(
    () => ({
      state,
      handleInputChange,
      handleKeyDown,
      selectEmoji,
      close,
    }),
    [state, handleInputChange, handleKeyDown, selectEmoji, close]
  );
}
