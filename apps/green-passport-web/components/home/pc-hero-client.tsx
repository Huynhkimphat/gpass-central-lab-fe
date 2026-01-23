'use client';

import { useState } from 'react';

import clsx from 'clsx';
import { motion } from 'framer-motion';

import { Caption1 } from '@/components/typography';

import { AnimatedScrollDown } from '../animated-scroll-down';
import Image from '../image';
import { Button } from '../ui/button';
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

  const handleOpenVideo = () => {
    setIsVideoOpen(true);
  };

  const handleCloseVideo = () => {
    setIsVideoOpen(false);
  };

  return (
    <>
      {/* Content Container with padding - Positioned above video */}
      <div className='relative w-full h-full px-[80px] py-[60px] z-10'>
        {/* Main Content Grid - Two Columns Layout */}
        <div className='flex items-end justify-between h-full gap-8'>
          {/* Left Section */}
          <motion.div
            className='flex flex-col gap-4 max-w-[293px] pb-[60px]'
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.3,
              ease: 'easeOut',
              delay: 0.3, // show first
            }}
          >
            <div
              onClick={handleOpenVideo}
              className='relative cursor-pointer group overflow-hidden rounded-lg'
            >
              <Image
                internalAsset
                src='/home/gpass_teaser_thumbnail.png'
                width={293}
                height={270}
                className='w-full h-auto object-cover rounded-lg transition-transform duration-300 group-hover:scale-105 gpass-teaser-trigger'
                alt='Gpass Teaser'
              />
            </div>

            <Caption1
              content={dict['title-left']}
              className='mt-2 !text-xl leading-[140%] text-gray-600'
            />

            <Button onClick={handleOpenVideo} className='mt-2 w-fit gpass-teaser-trigger'>
              <Image
                internalAsset
                src='/icons/icon-play.svg'
                width={24}
                height={24}
                alt='Play icon'
              />
              {dict['button-action']}
            </Button>
          </motion.div>

          {/* Right Section */}
          <motion.div
            className='flex flex-col gap-6 max-w-[400px] pb-[60px]'
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.3,
              ease: 'easeOut',
              delay: 0.8, // appear after left section
            }}
          >
            <Caption1
              content={dict['title-right']}
              className={clsx(
                'text-gray-600 !text-xl leading-relaxed flex flex-wrap',
                locale === 'th' ? 'max-w-80' : 'max-w-68'
              )}
            />
            <AnimatedScrollDown text={dict['scroll-down']} className='items-start' />
          </motion.div>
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
