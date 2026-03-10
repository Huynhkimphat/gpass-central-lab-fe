'use client';

import Image from 'next/image';
import { useRef } from 'react';

import clsx from 'clsx';

import {
  MotionDiv,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';
import { useI18n } from '@/providers/locale-context';

const AnimatedKeyFeatureVideo = () => {
  const { messages } = useI18n();
  const dict = messages.homePage.keyFeatures;
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Animation configs - disabled if user prefers reduced motion
  const globeAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, x: '100%' },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.4 },
        transition: { duration: 0.6, delay: 0.4, ease: 'easeInOut' as const },
      };

  const successRateAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, x: '-100%' },
        viewport: { once: true, amount: 0.4 },
        whileInView: { opacity: 1, x: 0 },
        transition: { duration: 0.6, delay: 1, ease: 'easeInOut' as const },
      };

  return (
    <div ref={ref} className='relative w-full max-w-[250px] lg:max-w-[400px] '>
      {/* Main Phone Image */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className='w-full lg:max-w-[325px] h-auto object-contain z-0 rounded-[3rem] pointer-events-none'
      >
        <source src='/home/key-features/phone.mp4' type='video/mp4' />
      </video>

      {/* Floating Globe Element - Top Left */}
      <MotionDiv
        {...globeAnimation}
        className={clsx(
          'absolute -top-10 lg:-top-24 left-0 -translate-x-1/2',
          'flex flex-col items-center gap-3',
          'bg-white/95 rounded-2xl p-4 lg:p-6 shadow-lg',
          'w-33 md:w-45'
        )}
      >
        <Image
          src='/home/key-features/globe.png'
          alt='AI Globe'
          width={60}
          height={60}
          className='w-10 lg:w-15 h-10 lg:h-15 object-contain'
        />
        <div className='w-full text-center text-xs lg:text-base leading-[1.4] '>
          <p
            className='text-neutral-600 inline'
            dangerouslySetInnerHTML={{ __html: dict.recordingYour }}
          />{' '}
          <span
            className='font-semibold text-neutral-900 inline'
            dangerouslySetInnerHTML={{ __html: dict.ourAI }}
          />
        </div>
      </MotionDiv>

      {/* Floating Success Rate Element - Right Side */}
      <MotionDiv
        {...successRateAnimation}
        className={clsx(
          'absolute top-1/3 left-full -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-0',
          'md:-right-8 w-29 md:w-39',
          'bg-white/95 rounded-2xl p-4 lg:p-6 shadow-lg'
        )}
      >
        <div className='text-center'>
          <p className='text-xl lg:text-3xl leading-[1.3] font-bold text-blue-600 mb-1'>
            98%
          </p>
          <p className='text-xs lg:text-base leading-[1.4] text-neutral-600 whitespace-nowrap'>
            {dict.successRate}
          </p>
        </div>
      </MotionDiv>
    </div>
  );
};

export default AnimatedKeyFeatureVideo;
