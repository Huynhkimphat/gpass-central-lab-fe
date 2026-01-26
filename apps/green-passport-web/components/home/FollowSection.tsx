'use client';
import Link from 'next/link';
import React, { Fragment } from 'react';

import { sendGTMEvent } from '@next/third-parties/google';
import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';

import Image from '@/components/image';
import { SectionMarker } from '@/components/section-marker';
import { GA_EVENT } from '@/constants/ga-event';
import { useI18n } from '@/providers/locale-context';

import {
  AnimatedDescription,
  AnimatedSectionTitle,
} from './animated/typography.animated';

const socialItems = [
  {
    key: 'tiktok',
    iconSrc: '/common/tiktok.png',
    link: 'https://www.tiktok.com/@gpass_official',
    tag: '@gpass_official',
  },

  {
    key: 'youtube',
    iconSrc: '/common/youtube.png',
    link: 'https://www.youtube.com/@GPass%E0%B8%94%E0%B8%B4%E0%B8%88%E0%B8%B4%E0%B8%97%E0%B8%B1%E0%B8%A5GAP',
    tag: '@GPass ดิจิทัล GAP',
  },
  {
    key: 'facebook',
    iconSrc: '/common/facebook.png',
    link: 'https://www.facebook.com/share/1AQJes8N5N/?mibextid=wwXIfr',
    tag: 'GPass ดิจิทัล GAP',
  },
  {
    key: 'line',
    iconSrc: '/common/line.png',
    link: 'https://line.me/R/ti/p/%40469qqghi',
    tag: '@ProPass',
  },
];

const FollowSection = () => {
  const { messages } = useI18n();
  const dict = messages.homePage.socialMedia;
  return (
    <section
      className='follow-section md:px-[120px] pt-16 md:pt-24 pb-16 md:pb-32'
      id='social-media'
      data-internal-view='social-media'
    >
      <div className='container'>
        <div
          className={clsx(
            'flex flex-col md:flex-row gap-6 justify-between items-center md:items-start'
          )}
        >
          <div className='flex flex-col items-center md:items-start gap-4 md:max-w-xs'>
            <SectionMarker name={dict.name} />
            <AnimatedSectionTitle className=' text-gray-800' content={dict.title} />
            <AnimatedDescription
              className='lg:!text-lg md:!text-base'
              content={dict.description}
            />
          </div>
          <div
            className={clsx(
              'w-full',
              'grid grid-cols-1 md:grid-cols-2 gap-4 ',
              'px-5 md:px-0',
              'max-w-[716px]'
            )}
          >
            {socialItems.map((item) => (
              <Fragment key={item.key}>
                <Link
                  href={item.link as any}
                  target='_blank'
                  className={clsx(
                    'w-full',
                    'p-4 rounded-lg',
                    'flex md:hidden',
                    'bg-white hover:bg-blue-50 border border-border',
                    `social-${item.key}`
                  )}
                  onClick={() =>
                    sendGTMEvent({
                      event: GA_EVENT.SOCIAL.CLICK,
                      social_media: item.key,
                    })
                  }
                >
                  <div className='flex items-center gap-3 flex-1'>
                    <Image
                      src={item.iconSrc}
                      alt={item.key}
                      width={40}
                      height={40}
                      internalAsset
                    />
                    <div className='flex-1'>
                      <div className='text-sm font-semibold'>
                        {dict[item.key as keyof typeof dict]}
                      </div>
                      <div className='text-sm text-neutral-500'>{item.tag}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={24} />
                </Link>
                <Link
                  href={item.link as any}
                  target='_blank'
                  className={clsx(
                    'w-full',
                    'p-4 rounded-lg',
                    'hidden md:flex flex-col gap-4',
                    'bg-white hover:bg-blue-50 border border-border',
                    `social-${item.key}`
                  )}
                  onClick={() =>
                    sendGTMEvent({
                      event: GA_EVENT.SOCIAL.CLICK,
                      social_media: item.key,
                    })
                  }
                >
                  <div className='flex items-center justify-between gap-3'>
                    <Image
                      src={item.iconSrc}
                      alt={item.key}
                      width={40}
                      height={40}
                      internalAsset
                    />
                    <ArrowUpRight size={24} />
                  </div>

                  <div className=''>
                    <div className='text-sm font-semibold'>
                      {dict[item.key as keyof typeof dict]}
                    </div>
                    <div className='text-sm text-neutral-500'>{item.tag}</div>
                  </div>
                </Link>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FollowSection;
