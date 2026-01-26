'use client';

import { EMOJI_MAP } from '../_lib/emojis';

export type EmojiMap = Record<string, string>;

export const DEFAULT_EMOJI_KEYS = ['+1', '-1', '100', '1234', 'smile'];

// Regex to match emoji shortcodes like :+1: or :rocket:
export const EMOJI_SHORTCODE_REGEX = /:([a-zA-Z0-9_+-]+):/g;

export function useGitHubEmojis() {
  return { emojis: EMOJI_MAP, isLoading: false };
}

export function renderContentWithEmojis(content: string, emojis: EmojiMap): string {
  if (!content || Object.keys(emojis).length === 0) {
    return content;
  }

  return content.replace(EMOJI_SHORTCODE_REGEX, (match, emojiKey) => {
    const emoji = emojis[emojiKey];
    return emoji || match;
  });
}
