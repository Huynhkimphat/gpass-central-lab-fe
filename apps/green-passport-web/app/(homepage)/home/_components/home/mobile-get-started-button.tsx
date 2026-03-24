'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@dt/base-ui/components/button';
import { ArrowRight } from 'lucide-react';

import { appConfigs } from '@/lib/configs/app-config';
import { cn } from '@/lib/utils/tw';
import { useI18n } from '@/providers/locale-context';

export const MobileGetStartedButton = () => {
  const { messages, locale } = useI18n();
  const navDict = messages.navigation;
  const stickyRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const getStartedButtonClassName =
    'get-started-button bg-primary !text-white hover:!text-white hover:bg-blue-400';

  const handleGetStarted = () => {
    alert('Coming soon!');
    // window.open(`${appConfigs.getStartedDomain}?lang=${locale}`, '_blank');
  };

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    const observeSticky = () => {
      const sticky = stickyRef.current;
      const sentinel = sentinelRef.current;
      if (!sticky || !sentinel) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const isIntersecting = entry.isIntersecting;
            setIsSticky(!isIntersecting);
            if (isIntersecting) {
              sticky.setAttribute('data-sticky', 'false');
            } else {
              sticky.setAttribute('data-sticky', 'true');
            }
          });
        },
        { threshold: [0] }
      );
      observer.observe(sentinel);
    };
    observeSticky();
    return () => observer?.disconnect();
  }, []);

  return (
    <>
      {/* Sentinel element - marks the position where stickiness activates */}
      <div ref={sentinelRef} className='w-full' />

      {/* Sticky container - positioned at top, but button displays at bottom */}
      <div
        ref={stickyRef}
        className={cn('sticky top-0 z-50 h-0 w-full group md:hidden')}
        data-sticky='false'
      >
        <div
          className={cn(
            'w-full transition-all duration-300',
            'fixed bottom-0 left-0 right-0',
            "group-data-[sticky='false']:translate-y-full group-data-[sticky='false']:opacity-0",
            "group-data-[sticky='true']:translate-y-0 group-data-[sticky='true']:opacity-100"
          )}
        >
          <div
            className={cn(
              'w-full transition-all duration-300 px-5 py-4',
              'bg-white border-none shadow-[0_0_15px_20px_rgba(255,255,255,0.8)]'
            )}
          >
            <Button
              onClick={handleGetStarted}
              size='lg'
              className={cn(
                'w-full transition-all duration-300 rounded-xl',
                getStartedButtonClassName
              )}
              aria-label={navDict.getStarted}
            >
              {navDict.getStarted}
              <ArrowRight className='!w-[22px] !h-[22px] font-bold' />
            </Button>
          </div>
        </div>
      </div>

      {/* Static button - visible before sticky activates */}
      <div
        className={cn(
          'w-full px-6 transition-all duration-300 mb-4',
          isSticky && 'opacity-0 pointer-events-none'
        )}
      >
        <Button
          onClick={handleGetStarted}
          className={cn('w-full mx-auto rounded-xl py-2', getStartedButtonClassName)}
          aria-label={navDict.getStarted}
        >
          {navDict.getStarted}
          <ArrowRight className='!w-[22px] !h-[22px] font-bold' />
        </Button>
      </div>
    </>
  );
};
