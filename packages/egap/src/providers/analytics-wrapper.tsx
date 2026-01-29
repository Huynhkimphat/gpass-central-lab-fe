import Script from 'next/script';

import { GoogleTagManager } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { appConfigs } from '@/lib/configs/app-config';

const gtmId = appConfigs.gtmId;

function DevelopmentAnalytics() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default function AnalyticsWrapper({
  consentSettings,
}: {
  consentSettings: Partial<Gtag.GTMConsentSettings> | null;
}) {
  return (
    <>
      {process.env.NODE_ENV === 'development' && <DevelopmentAnalytics />}
      {gtmId && (
        <>
          <Script strategy='afterInteractive' id='gtm-consent-init'>
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: '${
                  consentSettings?.analytics_storage === 'granted' ? 'granted' : 'denied'
                }',
                functionality_storage: '${
                  consentSettings?.functionality_storage === 'granted'
                    ? 'granted'
                    : 'denied'
                }',
                ad_storage: '${
                  consentSettings?.ad_storage === 'granted' ? 'granted' : 'denied'
                }',
                ad_user_data: '${
                  consentSettings?.ad_user_data === 'granted' ? 'granted' : 'denied'
                }',
                ad_personalization: '${
                  consentSettings?.ad_personalization === 'granted' ? 'granted' : 'denied'
                }',
              });
            `}
          </Script>
          <GoogleTagManager gtmId={gtmId} />
        </>
      )}
    </>
  );
}
