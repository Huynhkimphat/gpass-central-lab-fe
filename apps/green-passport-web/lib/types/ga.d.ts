declare global {
  declare namespace Gtag {
    interface Gtag {
      (
        command: 'consent',
        action: 'update' | 'default',
        config: Partial<GTMConsentSettings>
      ): void;
      (command: 'config', targetId: string, config?: CustomParams): void;
      (command: 'set', config: CustomParams): void;
      (command: 'js', config: Date): void;
      (
        command: 'event',
        eventName: EventNames | string,
        eventParams?: CustomParams
      ): void;
    }

    type ConsentSettings = 'granted' | 'denied';
    interface GTMConsentSettings {
      analytics_storage: ConsentSettings;
      ad_storage: ConsentSettings;
      personalization_storage: ConsentSettings;
      functionality_storage: ConsentSettings;
      ad_user_data: ConsentSettings;
      ad_personalization: ConsentSettings;
    }

    interface CustomParams {
      [key: string]: unknown;
    }
  }

  interface Window {
    gtag?: Gtag.Gtag;
    dataLayer?: object[];
  }
}

export { Gtag as GtagType };
