'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC, type MouseEvent, startTransition, useEffect, useState } from 'react';

import { Button } from '@dt/base-ui/components/button';
import { sendGTMEvent } from '@next/third-parties/google';
import { AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import {
  MotionDiv,
  MotionNav,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';
import { useBlockScroll } from '@/hooks/use-block-scroll';
import { appConfigs } from '@/lib/configs/app-config';
import { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils/tw';
import { useI18n } from '@/providers/locale-context';

import { GA_EVENT } from '../../../_libs/constants/ga-event';
import {
  HOME_PATH,
  MIN_TOP_PX,
  getNavigationHref,
  isHomePath,
  localeItems,
  navigationItems,
} from './config';

export const MobileHeader: FC = () => {
  const { messages, locale, changeLocale } = useI18n();
  const navDict = messages.navigation;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const getStartedButtonClassName =
    'bg-primary !text-white hover:!text-white hover:bg-blue-400';

  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  const onGetStarted = () => {
    alert('Coming soon!');
    // window.open(`${appConfigs.getStartedDomain}?lang=${locale}`, '_blank');
  };

  const pathname = usePathname();
  const isHomePage = isHomePath(pathname);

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

  const handleChangeLocale = async (locale: string) => {
    await changeLocale(locale as Locale);

    startTransition(() => {
      sendGTMEvent({
        event: GA_EVENT.CHANGE_LOCALE,
        locale,
      });
    });

    onClose();
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const threshold = 30;
      if (currentScrollY >= lastScrollY && currentScrollY > threshold) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      const shouldFixedMenuHidden = window.innerWidth >= 1280;
      if (shouldFixedMenuHidden && isOpen) {
        onClose();
        setHidden(false);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  useBlockScroll(isOpen);

  // Animation configs - disabled if user prefers reduced motion
  const navAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 1, background: '#ffffff00', y: 0 },
        animate: {
          opacity: hidden ? 0 : 1,
          background: hidden || lastScrollY < MIN_TOP_PX ? '#ffffff00' : '#ffffffff',
          y: hidden ? -100 : 0,
        },
        transition: { duration: 0.3 },
      };

  const menuAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { height: 0, opacity: 0, y: 50 },
        animate: { height: '100dvh', opacity: 1, y: 0 },
        exit: { height: 0, opacity: 0, y: 50 },
        transition: { duration: 0.3, ease: 'easeInOut' as const },
      };

  const bgAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { backgroundPositionX: '34%' },
        animate: { backgroundPositionX: '100%' },
        exit: { backgroundPositionX: '34%' },
        transition: { delay: 0.5, duration: 24, ease: 'easeInOut' as const },
      };

  return (
    <>
      <header
        className={cn(
          'w-full h-(--header-height-mobile) fixed z-1000 xl:hidden',
          hidden ? '' : 'gpass-header'
        )}
      >
        <MotionNav
          {...navAnimation}
          className='w-full h-full flex justify-between items-center px-[var(--px-mobile)] py-3 cursor-pointer z-10'
        >
          <Link
            href={isHomePage ? '#hero' : (HOME_PATH as any)}
            onClick={handleHeroClick}
          >
            <Image
              src='/green-passport/logo.png'
              width={127}
              height={66}
              alt='Gpass Logo'
              className='w-[127px] h-[66px] object-contain'
            />
          </Link>
          <button
            onClick={onOpen}
            className='bg-transparent outline-0 border-0'
            aria-label='Open navigation menu'
          >
            <Image src='/hamburger.svg' width={48} height={48} alt='Menu' />
          </button>
        </MotionNav>
      </header>

      {/* menu */}
      <AnimatePresence>
        {isOpen && (
          <MotionDiv
            {...menuAnimation}
            style={{
              overflow: 'hidden',
              backgroundColor: '#4B5563',
            }}
            className='w-full h-full !bg-no-repeat !bg-cover fixed left-0 bottom-0 rounded-tr-4xl z-1002'
          >
            <div className='flex justify-end px-[var(--px-mobile)] py-3 relative z-10'>
              <button
                onClick={onClose}
                className='bg-transparent outline-0 border-0'
                aria-label='Close navigation menu'
              >
                <Image src='/close.svg' width={48} height={48} alt='Close' />
              </button>
            </div>
            <nav className='h-full relative z-10'>
              <ol className='px-[36px] h-full flex flex-col justify-end gap-6 pb-32'>
                {navigationItems.map((item) => (
                  <li
                    key={item.key}
                    className='text-white text-[32px] text-4xl leading-10'
                  >
                    <Link
                      href={getNavigationHref(pathname, item.link) as any}
                      prefetch
                      onClick={() => onClose()}
                      className='px-1 pb-2'
                    >
                      {navDict[item.key as keyof typeof navDict]}
                    </Link>
                  </li>
                ))}
                <li className='flex gap-8 py-4'>
                  {localeItems.map((item) => (
                    <button
                      key={item.key}
                      className={cn(
                        'flex gap-2 items-center text-white not-last:pr-8 not-last:border-r-1 not-last:border-white uppercase bg-transparent border-0 p-0 cursor-pointer',
                        locale === item.key && 'underline'
                      )}
                      onClick={() => handleChangeLocale(item.key)}
                      aria-label={`Switch to ${item.key}`}
                    >
                      <Image
                        src={item.iconSrc}
                        width={36}
                        height={22}
                        alt={item.key}
                        className='w-[36px] h-[22px]'
                      />
                      {item.key}
                    </button>
                  ))}
                </li>
                <li>
                  <Button className={getStartedButtonClassName} onClick={onGetStarted}>
                    {navDict.getStarted}
                    <ArrowRight className='w-[22px] h-[22px] font-bold' />
                  </Button>
                </li>
              </ol>
            </nav>

            {isOpen && (
              <AnimatePresence>
                <MotionDiv
                  {...bgAnimation}
                  className={cn(
                    'w-full h-full bg-no-repeat bg-cover rounded-tr-4xl',
                    'absolute left-0 bottom-0 z-0',
                    "bg-[url('/home/menu-bg-mobile.webp')]"
                  )}
                ></MotionDiv>
              </AnimatePresence>
            )}
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};
