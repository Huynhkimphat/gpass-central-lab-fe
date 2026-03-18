import { readFileSync } from 'fs';
import { join } from 'path';

import { type Locale } from './i18n';

/**
 * Dynamically loads HTML content from the public folder based on locale
 */
export function getHtmlContent(
  folder: 'privacy' | 'cookies' | 'terms' | 'community-standard',
  locale: Locale
): string {
  try {
    const fileName = `${locale}.html`;
    const filePath = join(process.cwd(), 'public', folder, fileName);
    return readFileSync(filePath, 'utf-8');
  } catch (error) {
    console.error(`Error loading ${folder} HTML:`, error);
    throw new Error(`Failed to load ${folder} policy for locale: ${locale}`);
  }
}
