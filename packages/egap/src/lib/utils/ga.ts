import { appConfigs } from '@/lib/configs/app-config';

export const updateGTMConsent = (consentSettings: Partial<Gtag.GTMConsentSettings>) => {
  if (typeof window === 'undefined') {
    return;
  }

  if (typeof window.gtag !== 'function') {
    if (appConfigs.environment === 'development') {
      console.warn('GA has not been initialized yet');
    }
    return;
  }

  return window.gtag('consent', 'update', consentSettings);
};

export const sendGAEvent = (event: string, data?: Gtag.CustomParams) => {
  if (typeof window === 'undefined') {
    return;
  }

  if (typeof window.gtag !== 'function') {
    if (appConfigs.environment === 'development') {
      console.warn('GA has not been initialized yet');
    }
    return;
  }

  return window.gtag('event', event, data);
};
