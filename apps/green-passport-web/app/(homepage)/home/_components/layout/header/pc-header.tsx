'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type MouseEvent, startTransition, useEffect, useState } from 'react';

import { Button } from '@dt/base-ui/components/button';
import { sendGTMEvent } from '@next/third-parties/google';
import { ArrowRight } from 'lucide-react';

import {
  MotionDiv,
  MotionNav,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';
import { appConfigs } from '@/lib/configs/app-config';
import { localeConfig } from '@/lib/i18n';
import { cn } from '@/lib/utils/tw';
import { useI18n } from '@/providers/locale-context';

import { GA_EVENT } from '../../../_libs/constants/ga-event';
import {
  HOME_PATH,
  MIN_TOP_PX,
  getNavigationHref,
  isHomePath,
  navigationItems,
} from './config';

export const PCHeader = () => {
  const { messages, locale, changeLocale } = useI18n();
  const navigationDict = messages.navigation;
  const pathname = usePathname();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hovering, setHovering] = useState(false);
  const getStartedButtonClassName =
    'get-started-button bg-primary !text-white hover:!text-white hover:bg-blue-400';

  const isHomePage = isHomePath(pathname);
  const onGetStarted = () => {
    alert('Coming soon!');
  };

  const handleHeroClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHomePage) {
      return;
    }

    event.preventDefault();
    const url = new URL(window.location.href);
    url.hash = 'hero';
    window.history.replaceState(window.history.state, '', url);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const toggleLocale = async () => {
    const newLocale = locale === 'en' ? 'th' : 'en';
    await changeLocale(newLocale);

    startTransition(() => {
      sendGTMEvent({
        event: GA_EVENT.CHANGE_LOCALE,
        locale: newLocale,
      });
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && !hovering) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, hovering]);

  // Animation configs - disabled if user prefers reduced motion
  const navAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 1, background: '#ffffff00' },
        animate: {
          opacity: hidden && !hovering ? 0 : 1,
          background:
            (hidden && !hovering) || lastScrollY < MIN_TOP_PX ? '#ffffff00' : '#ffffffff',
        },
        transition: { duration: 0.3 },
      };

  const logoAnimation = prefersReducedMotion
    ? {}
    : {
        animate:
          hidden && !hovering
            ? { x: 40, opacity: 0, filter: 'blur(4px)' }
            : { x: 0, opacity: 1, filter: 'blur(0px)' },
        transition: { duration: 0.4, ease: 'easeInOut' as const },
      };

  const underlineAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { scaleX: 0 },
        animate: { scaleX: 1 },
        transition: { duration: 0.2, ease: 'easeInOut' as const },
      };

  return (
    <>
      <header
        className='w-full h-(--header-height-pc) hidden xl:block fixed top-0 left-0 z-1000'
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <MotionNav {...navAnimation} className='h-full px-(--px-pc) cursor-pointer z-10'>
          <div className='h-full container flex justify-between items-center'>
            <Link
              href={isHomePage ? '#hero' : (HOME_PATH as any)}
              prefetch
              onClick={handleHeroClick}
              className='flex h-full items-center shrink-0'
            >
              <div className='flex items-center gap-1'>
                <Image
                  src='/green-passport/logo-ico.png'
                  alt='Gpass Logo'
                  width={37.24}
                  height={39.28}
                />
                <MotionDiv
                  {...logoAnimation}
                  className='overflow-hidden flex items-center'
                >
                  <Image
                    src='/green-passport/logo-text.png'
                    alt='Gpass Logo'
                    width={88.71}
                    height={57.56}
                    style={{
                      marginTop: '4px',
                    }}
                  />
                </MotionDiv>
              </div>
            </Link>

            <ol className='flex gap-4'>
              {navigationItems.map((item) => {
                const isActive = pathname === item.link;
                return (
                  <li key={item.key} className='relative'>
                    <Link
                      href={getNavigationHref(pathname, item.link) as any}
                      prefetch
                      className={cn(
                        'transition-colors duration-200 inline-block px-3 py-2 rounded-lg hover:bg-neutral-100',
                        isActive ? 'text-blue-600' : 'text-neutral-700'
                      )}
                    >
                      {navigationDict[item.key as keyof typeof navigationDict]}
                    </Link>
                    {isActive && (
                      <MotionDiv
                        {...underlineAnimation}
                        className='absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600'
                      />
                    )}
                  </li>
                );
              })}
            </ol>
            <div className='flex items-center gap-2'>
              <Button variant='link' className='hover:text-none' onClick={toggleLocale}>
                <Image src='/lang.svg' width={16} height={16} alt='Switch lang' />
                {localeConfig[locale].abbr}
              </Button>
              {/* <Link
                href={`${appConfigs.getStartedDomain}?lang=${locale}` as any}
                prefetch
                target='_blank'
                className='inline-flex hover:!text-white'
              > */}
              <Button className={getStartedButtonClassName} onClick={onGetStarted}>
                {navigationDict.getStarted}
                <ArrowRight className='w-[22px] h-[22px] font-bold' />
              </Button>
              {/* </Link> */}
            </div>
          </div>
        </MotionNav>
      </header>
      {/* <div className="h-[100px] bg-transparent hidden md:block" /> */}
    </>
  );
};
