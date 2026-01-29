'use client';

import { startTransition, useState } from 'react';

import { Button } from '@dt/base-ui/components/button';
import { sendGTMEvent } from '@next/third-parties/google';
import clsx from 'clsx';

import { GA_EVENT } from '@/lib/constants/ga-event';
import { setContentSettingsCookie } from '@/lib/utils/cookie';
import { updateGTMConsent } from '@/lib/utils/ga';

interface CookiePromptProps {
  cookiePrompt: {
    desc1: string;
    desc2: string;
    accept: string;
  };
}

export default function CookiePrompt({ cookiePrompt }: CookiePromptProps) {
  const [isOpen, setIsOpen] = useState(true);

  const handleAccept = () => {
    setIsOpen(false);

    startTransition(async () => {
      const consentSettings: Partial<Gtag.GTMConsentSettings> = {
        analytics_storage: 'granted',
        functionality_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
      };

      await setContentSettingsCookie(consentSettings);
      updateGTMConsent(consentSettings);

      sendGTMEvent({
        event: GA_EVENT.COOKIE_CONSENT.ACCEPT,
      });
    });
  };

  return (
    <div
      className={clsx(
        'w-screen fixed bottom-0 left-0 z-51',
        'py-6 bg-info-bg-2',
        isOpen
          ? 'transition-none opacity-0 animate-[flyIn_0.3s_ease-in-out_forwards] delay-1000 cookie-prompt-open'
          : 'transition-all duration-300 translate-y-full animate-[flyOut_1s_ease-in-out_forwards]'
      )}
    >
      <div
        className={clsx(
          'max-w-5xl mx-auto px-5 lg:px-10',
          'flex flex-col lg:flex-row items-center justify-between gap-5'
        )}
      >
        <div
          className={clsx(
            'inline lg:flex flex-col gap-2 lg:gap-0 ',
            'text-sm lg:text-base font-poppins leading-[1.4] text-neutral-500'
          )}
        >
          <span>{cookiePrompt.desc1}</span>
          <span className='inline lg:hidden'> </span>
          <span dangerouslySetInnerHTML={{ __html: cookiePrompt.desc2 }} />
        </div>
        <Button variant='default' className='w-full lg:w-44' onClick={handleAccept}>
          {cookiePrompt.accept}
        </Button>
      </div>
    </div>
  );
}
