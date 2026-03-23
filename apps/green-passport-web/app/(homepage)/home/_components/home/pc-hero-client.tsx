'use client';

import Image from 'next/image';
import { useState } from 'react';

import { Button } from '@dt/base-ui/components/button';
import clsx from 'clsx';

import {
  MotionDiv,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';
import { Caption1 } from '@/app/(homepage)/home/_components/typography';

import { AnimatedScrollDown } from '../animated-scroll-down';
import { VideoDialog } from '../video-dialog';

interface PCHeroClientProps {
  dict: {
    'title-left': string;
    'title-right': string;
    'button-action': string;
    'scroll-down': string;
  };
  locale: string;
}

export const PCHeroClient = ({ dict, locale }: PCHeroClientProps) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const actionButtonClassName =
    'mt-2 w-fit gpass-teaser-trigger bg-primary !text-white hover:!text-white hover:bg-blue-400';

  const handleOpenVideo = () => {
    setIsVideoOpen(true);
  };

  const handleCloseVideo = () => {
    setIsVideoOpen(false);
  };

  // Animation config - disabled if user prefers reduced motion
  const leftSectionAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          duration: 0.3,
          ease: 'easeOut' as const,
          delay: 0.3,
        },
      };

  const rightSectionAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          duration: 0.3,
          ease: 'easeOut' as const,
          delay: 0.8,
        },
      };

  return (
    <>
      {/* Content Container with padding - Positioned above video */}
      <div className='relative w-full h-full px-[80px] py-[60px] z-10'>
        {/* Main Content Grid - Two Columns Layout */}
        <div className='flex items-end justify-between h-full gap-8'>
          {/* Left Section */}
          <MotionDiv
            className='flex flex-col gap-4 max-w-[293px] pb-[60px]'
            {...leftSectionAnimation}
          >
            <button
              onClick={handleOpenVideo}
              className='relative cursor-pointer group overflow-hidden rounded-lg border-0 p-0 bg-transparent'
              aria-label='Play video teaser'
            >
              <Image
                src='/home/gpass_teaser_thumbnail.png'
                width={293}
                height={270}
                className='w-full h-auto object-cover rounded-lg transition-transform duration-300 group-hover:scale-105 gpass-teaser-trigger'
                alt='Gpass Teaser'
              />
            </button>

            <Caption1
              content={dict['title-left']}
              className='mt-2 !text-xl leading-[140%] text-gray-600'
            />

            <Button onClick={handleOpenVideo} className={actionButtonClassName}>
              <Image src='/icons/icon-play.svg' width={24} height={24} alt='Play icon' />
              {dict['button-action']}
            </Button>
          </MotionDiv>

          {/* Right Section */}
          <MotionDiv
            className='flex flex-col gap-6 max-w-[400px] pb-[60px]'
            {...rightSectionAnimation}
          >
            <Caption1
              content={dict['title-right']}
              className={clsx(
                'text-gray-600 !text-xl leading-relaxed flex flex-wrap',
                locale === 'th' ? 'max-w-80' : 'max-w-68'
              )}
            />
            <AnimatedScrollDown text={dict['scroll-down']} className='items-start' />
          </MotionDiv>
        </div>
      </div>

      {/* Video Dialog */}
      <VideoDialog
        isOpen={isVideoOpen}
        onClose={handleCloseVideo}
        // videoUrl="https://www.youtube.com/watch?v=ee7Q18VP5YA"
        videoUrl='https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_teaser_final_3.mp4'
      />
    </>
  );
};
