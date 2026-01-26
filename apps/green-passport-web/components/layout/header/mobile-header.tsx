'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC, startTransition, useEffect, useState } from 'react';

import { sendGTMEvent } from '@next/third-parties/google';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';
import { appConfigs } from '@/configs/app-config';
import { GA_EVENT } from '@/constants/ga-event';
import { useBlockScroll } from '@/hooks/use-block-scroll';
import { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useI18n } from '@/providers/locale-context';

import { MIN_TOP_PX, localeItems, navigationItems } from './config';

export const MobileHeader: FC = () => {
  const { messages, locale, changeLocale } = useI18n();
  const navDict = messages.navigation;

  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  const onGetStarted = () => {
    window.open(`${appConfigs.getStartedDomain}?lang=${locale}`, '_blank');
  };

  const pathname = usePathname();
  const isHomePage = pathname === '/';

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

    window.addEventListener('scroll', handleScroll);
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

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  useBlockScroll(isOpen);

  return (
    <>
      <header
        className={cn(
          'w-full h-(--header-height-mobile) fixed z-1000 xl:hidden',
          hidden ? '' : 'gpass-header'
        )}
      >
        <motion.nav
          initial={{ opacity: 1, background: '#ffffff00', y: 0 }}
          animate={{
            opacity: hidden ? 0 : 1,
            background: hidden || lastScrollY < MIN_TOP_PX ? '#ffffff00' : '#ffffffff',
            y: hidden ? -100 : 0,
          }}
          transition={{ duration: 0.3 }}
          className='w-full h-full flex justify-between items-center px-[var(--px-mobile)] py-3 cursor-pointer z-10'
        >
          <Link href={isHomePage ? '#hero' : ('/' as any)}>
            <Image
              internalAsset
              src='/common/gpass-logo.png'
              width={127}
              height={66}
              alt='Gpass Logo'
              className='w-[127px] h-[66px] object-contain'
            />
          </Link>
          <button onClick={onOpen} className='bg-transparent outline-0 border-0'>
            <Image internalAsset src='/hamburger.svg' width={48} height={48} alt='Logo' />
          </button>
        </motion.nav>
      </header>

      {/* menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: 50 }}
            animate={{ height: '100dvh', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: 50 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{
              overflow: 'hidden',
              backgroundColor: '#4B5563',
            }}
            className='w-full h-full !bg-no-repeat !bg-cover fixed left-0 bottom-0 rounded-tr-4xl z-1002'
          >
            <div className='flex justify-end px-[var(--px-mobile)] py-3 relative z-10'>
              <button onClick={onClose} className='bg-transparent outline-0 border-0'>
                <Image internalAsset src='/close.svg' width={48} height={48} alt='Logo' />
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
                      href={isHomePage ? item.link : (`/${item.link}` as any)}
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
                    <div
                      key={item.key}
                      className={cn(
                        'flex gap-2 items-center text-white not-last:pr-8 not-last:border-r-1 not-last:border-white uppercase',
                        locale === item.key && 'underline'
                      )}
                      onClick={() => handleChangeLocale(item.key)}
                    >
                      <Image
                        internalAsset
                        src={item.iconSrc}
                        width={36}
                        height={22}
                        alt={item.key}
                        className='w-[36px] h-[22px]'
                      />
                      {item.key}
                    </div>
                  ))}
                </li>
                <li>
                  <Button onClick={onGetStarted}>
                    {navDict.getStarted}
                    <ArrowRight className='w-[22px] h-[22px] font-bold' />
                  </Button>
                </li>
              </ol>
            </nav>

            {isOpen && (
              <AnimatePresence>
                <motion.div
                  initial={{ backgroundPositionX: '34%' }}
                  animate={{ backgroundPositionX: '100%' }}
                  exit={{ backgroundPositionX: '34%' }}
                  transition={{ delay: 0.5, duration: 24, ease: 'easeInOut' }}
                  className={cn(
                    'w-full h-full bg-no-repeat bg-cover rounded-tr-4xl',
                    'absolute left-0 bottom-0 z-0',
                    "bg-[url('/home/menu-bg-mobile.webp')]"
                  )}
                ></motion.div>
              </AnimatePresence>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
