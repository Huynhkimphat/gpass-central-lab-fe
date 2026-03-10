import { Suspense, use } from 'react';

import {
  Locale,
  defaultLocale,
  getDictionaryWithLocale,
  isValidLocale,
} from '@/lib/i18n';

import AnalyticsWrapper from './analytics-wrapper';
import ConsentWrapper from './consent-wrapper';
import { LocaleProvider } from './locale-context';

function LocaleResolver({
  localePromise,
  consentPromise,
  children,
}: {
  children: React.ReactNode;
  localePromise: Promise<Locale>;
  consentPromise: Promise<Partial<Gtag.GTMConsentSettings> | null>;
}) {
  // use() allows React to suspend and stream - non-blocking
  const cookieLocale = use(localePromise);
  const consent = use(consentPromise);

  const initialLocale =
    cookieLocale && isValidLocale(cookieLocale) ? cookieLocale : defaultLocale;

  // Load dictionary for the resolved locale
  const { messages } = use(getDictionaryWithLocale());

  return (
    <>
      <LocaleProvider locale={initialLocale} messages={messages}>
        <Suspense fallback={null}>
          <ConsentWrapper initialConsent={consent} />
        </Suspense>
        {children}
      </LocaleProvider>

      <AnalyticsWrapper consentSettings={consent} />
    </>
  );
}

// Wrapper with Suspense boundary for progressive rendering
export default function AppWrapper({
  localePromise,
  consentPromise,
  children,
}: {
  children: React.ReactNode;
  localePromise: Promise<Locale>;
  consentPromise: Promise<Partial<Gtag.GTMConsentSettings> | null>;
}) {
  return (
    <Suspense fallback={null}>
      <LocaleResolver localePromise={localePromise} consentPromise={consentPromise}>
        {children}
      </LocaleResolver>
    </Suspense>
  );
}
