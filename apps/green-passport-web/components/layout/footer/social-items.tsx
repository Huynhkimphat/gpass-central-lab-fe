'use client';

import Link from 'next/link';

import { sendGTMEvent } from '@next/third-parties/google';
import clsx from 'clsx';
import { motion } from 'framer-motion';

import { GA_EVENT } from '@/constants/ga-event';

export const socialItems = [
  {
    key: 'facebook',
    iconSrc: '/facebook.svg',
    link: 'https://www.facebook.com/share/1AQJes8N5N/?mibextid=wwXIfr',
  },
  {
    key: 'tiktok',
    iconSrc: '/tiktok.svg',
    link: 'https://www.tiktok.com/@gpass_official',
  },
  {
    key: 'line',
    iconSrc: '/line.svg',
    link: 'https://line.me/R/ti/p/%40469qqghi',
  },
  {
    key: 'youtube',
    iconSrc: '/youtube.svg',
    link: 'https://www.youtube.com/@GPass%E0%B8%94%E0%B8%B4%E0%B8%88%E0%B8%B4%E0%B8%97%E0%B8%B1%E0%B8%A5GAP',
  },
];

const SocialItems = () => {
  return (
    <ol className='flex gap-8 mt-8'>
      {socialItems.map((item) => (
        <li key={item.key}>
          <Link
            href={item.link as any}
            target='_blank'
            prefetch
            className={clsx('text-neutral-600', `social-${item.key}`)}
            onClick={() =>
              sendGTMEvent({
                event: GA_EVENT.SOCIAL.CLICK,
                social_media: item.key,
              })
            }
          >
            {/* <motion.img
              src={item.iconSrc}
              width={24}
              height={24}
              alt={item.key}
              className='w-[24px] h-[24px]'
              whileHover={{ scale: 1.4 }}
              transition={{ duration: 0.2 }}
            /> */}
          </Link>
        </li>
      ))}
    </ol>
  );
};

export default SocialItems;
