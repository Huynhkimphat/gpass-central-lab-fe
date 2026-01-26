import React from 'react';

import clsx from 'clsx';

import {
  AnimatedDescription,
  AnimatedSectionTitle,
} from '@/components/home/animated/typography.animated';
import Image from '@/components/image';
import { SectionMarker } from '@/components/section-marker';
import { serverTranslation } from '@/lib/i18n.server';
import { cn } from '@/lib/utils';

export const MissionSection = async () => {
  const { messages, locale } = await serverTranslation();
  const dict = messages.homePage.mission;
  return (
    <section
      className='mission-section mx-auto lg:!px-8 md:mb-24 pt-6 md:pt-0 pb-16 md:pb-0'
      id='about'
      data-internal-view='about'
    >
      <div className='container'>
        <div className='flex flex-col items-center gap-4'>
          <SectionMarker name={dict.name} />
          <AnimatedSectionTitle className='text-center' content={dict.title} />
        </div>

        <div className='h-16 md:h-24'></div>

        {/* mission */}
        <div
          className={clsx(
            'grid grid-cols-1 md:grid-cols-2 items-center',
            'gap-8 md:gap-14 lg:gap-24'
          )}
        >
          <div className='hidden md:flex flex-col gap-2'>
            <div
              className={cn(
                'flex items-center gap-2 mr-auto',
                locale === 'th' ? 'flex-row-reverse' : ''
              )}
            >
              <h3 className='text-center text-2xl font-semibold'>{dict.mission}</h3>
              <Image
                internalAsset
                src='/common/gpass-small.png'
                alt='gpass_logo'
                width={127}
                height={48}
                className='w-auto h-auto mb-3'
              />
            </div>
            <AnimatedDescription
              className='text-neutral-500 text-base leading-relaxed'
              content={dict.description}
            />
          </div>

          {/* mobile */}
          <div className='flex md:hidden gap-4'>
            <div className='flex flex-col gap-2'>
              <div
                className={cn(
                  'flex items-center gap-2 mr-auto',
                  locale === 'th' ? 'flex-row-reverse' : ''
                )}
              >
                <h3 className='text-[1.375rem] leading-snug font-semibold'>
                  {dict.mission}
                </h3>
                <Image
                  internalAsset
                  src='/common/gpass-small.png'
                  alt='gpass_logo'
                  width={95}
                  height={36}
                  className='w-auto h-auto mb-2'
                />
              </div>
              <AnimatedDescription
                className='text-neutral-500 text-base leading-normal'
                content={dict.description}
              />
            </div>
          </div>

          <div
            className={clsx(
              'flex-1 relative aspect-[672/512]',
              'w-full h-auto md:h-[45vw] md:max-h-[512px]'
            )}
          >
            {/* <div
              className={clsx(
                "h-full w-auto aspect-[672/512]",
                "absolute top-0 left-0",
                "rounded-l-2xl md:rounded-l-3xl overflow-hidden"
              )}
            >
              <Image
                src="/home/about-us/gpass-app.png"
                alt="mission"
                width={672}
                height={512}
                className="w-full h-full"
              />
            </div> */}

            <div
              className={clsx(
                'flex-1 relative aspect-3/2 md:aspect-auto',
                'w-full h-auto '
              )}
            >
              <Image
                internalAsset
                src='/home/about-us/gpass-app.png'
                alt='Gpass App'
                width={768}
                height={512}
                className='w-full h-full rounded-2xl md:rounded-3xl'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
