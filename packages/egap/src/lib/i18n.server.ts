'use server';

import { getDictionaryWithLocale } from '@/lib/i18n';

/**
 * Server-side translation helper
 */
export async function serverTranslation() {
  return await getDictionaryWithLocale();
}
