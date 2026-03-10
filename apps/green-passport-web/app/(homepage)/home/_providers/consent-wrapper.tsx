'use client';

import { useSearchParams } from 'next/navigation';

import CookiePrompt from '@/app/(homepage)/home/_components/layout/cookie-prompt';

export default function ConsentWrapper({
  initialConsent,
}: {
  initialConsent: Partial<Gtag.GTMConsentSettings> | null;
}) {
  const searchParams = useSearchParams();

  const urlEmbedded = searchParams.get('embedded');
  const isEmbedded = urlEmbedded === 'true';

  if (isEmbedded || initialConsent) {
    return null;
  }

  return <CookiePrompt />;
}
