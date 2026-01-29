'use server';

import { cookies } from 'next/headers';

import { CONSENT_SETTINGS, NEXT_LOCALE } from '@/lib/constants/cookies';
import { Locale, defaultLocale } from '@/lib/i18n';

import { deserializeStringStorage, serializeStringStorage } from './common';

export async function setLocaleCookie(locale: Locale): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(NEXT_LOCALE, locale, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
}

export async function getLocaleCookie(): Promise<Locale> {
  const cookieStore = await cookies();
  const locale = cookieStore.get(NEXT_LOCALE)?.value as Locale;
  return locale || defaultLocale;
}

export async function getConsentSettings(): Promise<Partial<Gtag.GTMConsentSettings> | null> {
  const cookieStore = await cookies();
  const rawConsentSettings = cookieStore.get(CONSENT_SETTINGS)?.value;

  if (!rawConsentSettings) {
    return null;
  }

  const deserialized = deserializeStringStorage(rawConsentSettings);
  if (typeof deserialized !== 'object' || deserialized === null) {
    return null;
  }

  return deserialized as Partial<Gtag.GTMConsentSettings>;
}

export async function setContentSettingsCookie(
  consentSettings: Partial<Gtag.GTMConsentSettings>
): Promise<void> {
  const cookieStore = await cookies();
  const serializedConsentSettings = serializeStringStorage(consentSettings);
  cookieStore.set(CONSENT_SETTINGS, serializedConsentSettings, {
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
}
