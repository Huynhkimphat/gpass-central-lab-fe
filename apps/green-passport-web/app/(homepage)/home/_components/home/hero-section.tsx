import clsx from 'clsx';

import { Caption1 } from '@/app/(homepage)/home/_components/typography';
import { serverTranslation } from '@/lib/i18n.server';
import { cn } from '@/lib/utils/tw';

import { AnimatedScrollDown } from '../animated-scroll-down';
import { MobileGetStartedButton } from './mobile-get-started-button';
import { MobileVideoSection } from './mobile-video-section';
import { PCHeroClient } from './pc-hero-client';

export const HeroSection = () => {
  return (
    <div id='hero'>
      <MobileHeroSection />
      <PCHeroSection />
    </div>
  );
};

// const YOUTUBE_VIDEO_URL = "https://www.youtube.com/watch?v=ee7Q18VP5YA";
const VIDEO_URL =
  'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_teaser_final_3.mp4';

export const MobileHeroSection = async () => {
  const { messages, locale } = await serverTranslation();
  const dict = messages.homePage.hero;

  return (
    <>
      <section className='w-full md:hidden relative min-h-screen overflow-visible'>
        {/* Background Video Container - Fixed height for video */}
        <div className='relative h-[calc(100vh-var(--header-height-mobile))] overflow-visible scrollbar-hide'>
          <video
            autoPlay
            loop
            muted
            playsInline
            // 13.75rem is the of mobile device in video should be placed at
            // Ratio of the video is 5/9 so the height of the video is 1.8 times the width
            // The mobile device take 62% of the video height, so that the gap to be decreased is 38% of the video height
            className={clsx(
              'absolute pointer-events-none inset-0 w-full h-auto object-contain z-0',
              locale === 'th'
                ? 'top-[calc(12.5rem-100vw*1.8*0.38)]'
                : 'top-[calc(12.5rem-100vw*1.8*0.38)] min-[24rem]:top-[calc(13.75rem-100vw*1.8*0.38)]'
            )}
          >
            <source src='/home/hero-mobile.webm' type='video/webm' />
            <source src='/home/hero-mobile.mp4' type='video/mp4' />
          </video>

          {/* Top Section - Absolute Positioned in Safe Zone (below header) */}
          <div className='absolute top-0 left-0 right-0 z-10 pl-8 pr-4 pt-[calc(var(--header-height-mobile)+24px)]'>
            <h2
              className={cn(
                'font-semibold text-neutral-900 leading-tight',
                locale === 'th' ? 'text-2xl' : 'text-3xl'
              )}
            >
              {dict['mobile-title']}
            </h2>
            <h2
              className={cn(
                'font-semibold text-neutral-900 leading-tight',
                locale === 'th' ? 'text-2xl' : 'text-3xl'
              )}
            >
              {dict['mobile-title-into']}
              <span
                className={cn(
                  'hero-mobile-title font-semibold inline ml-2',
                  locale === 'th'
                    ? 'min-[24rem]:text-[2.5rem] text-4xl'
                    : 'min-[24rem]:text-5xl text-4xl'
                )}
              >
                {dict['mobile-title-sub']}
              </span>
            </h2>
          </div>
        </div>

        {/* Bottom Section - Outside video container, naturally flows below */}
        <div
          className={clsx(
            'relative z-10 pt-13 px-8 pb-4 flex flex-col -mt-24',
            'bg-[linear-gradient(0deg,#FFF_0%,#FFF_84.71%,#FFFFFF00_100%)]'
          )}
        >
          {/* Get Started Button */}
          <MobileGetStartedButton />
          <Caption1
            content={dict['title-right']}
            className='text-neutral-700 leading-relaxed px-8 flex flex-wrap'
          />
          <div className='mt-2 mb-4'>
            <AnimatedScrollDown
              text={dict['scroll-down']}
              className='ml-6 px-2 md:px-0'
            />
          </div>
        </div>
      </section>

      {/* Mobile Video Section - YouTube Video */}
      <MobileVideoSection videoUrl={VIDEO_URL} title={dict['title-left']} />
    </>
  );
};

export const PCHeroSection = async () => {
  const { messages, locale } = await serverTranslation();
  const dict = messages.homePage.hero;

  return (
    <section className='hidden md:flex mb-24 w-full bg-white items-center justify-center'>
      {/* Max Width Container - 1440px */}
      <div className='relative w-full max-w-[1440px] h-[964px] overflow-hidden mx-auto'>
        {/* Background Video - Positioned behind content */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className='absolute inset-0 w-full h-full object-cover z-0'
          key={locale}
        >
          <source src={`/home/hero-pc-${locale}.webm`} type='video/webm' />
          <source src={`/home/hero-pc-${locale}.mp4`} type='video/mp4' />
        </video>

        {/* Client Component with Interactive Elements */}
        <PCHeroClient dict={dict} locale={locale} />
      </div>
    </section>
  );
};
