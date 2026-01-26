import clsx from 'clsx';

import { Check } from '@/components/icons';
import { BookmarkStar, Cup, Flag } from '@/components/icons/blued';
import Image from '@/components/image';
import { serverTranslation } from '@/lib/i18n.server';

const AboutSection = async () => {
  const { messages } = await serverTranslation();
  const dict = messages.homePage.aboutUs;
  return (
    <section className='about-section mx-auto py-6 md:py-24 md:px-[120px]'>
      {/* mission */}
      <div className='container'>
        <div
          className={clsx(
            'grid grid-cols-1 md:grid-cols-2 items-center',
            'gap-8 md:gap-14 lg:gap-18'
          )}
        >
          <div className='hidden md:flex flex-col gap-4'>
            <div className='flex items-center gap-2'>
              <Cup size={56} className='flex-shrink-0' />
              <h3 className='text-center text-[1.75rem] leading-snug font-semibold'>
                {dict.mission}
              </h3>
            </div>
            {dict.missions.length &&
              dict.missions.map((mission, index) => (
                <div key={index}>
                  <p className='text-neutral-500 text-base leading-relaxed'>{mission}</p>
                </div>
              ))}
          </div>

          {/* mobile */}
          <div className='flex md:hidden gap-4'>
            <Cup size={48} className='flex-shrink-0' />
            <div className='flex flex-col gap-2'>
              <h3 className='text-[1.375rem] leading-snug font-semibold'>
                {dict.mission}
              </h3>
              {dict.missions.length &&
                dict.missions.map((mission, index) => (
                  <div key={index}>
                    <p className='text-neutral-500 text-base leading-normal'>{mission}</p>
                  </div>
                ))}
            </div>
          </div>

          <div
            className={clsx(
              'flex-1 relative aspect-[672/512]',
              'w-full h-auto md:h-[45vw] md:max-h-[512px]'
            )}
          >
            <div className={clsx('flex-1 relative aspect-3/2', 'w-full h-auto ')}>
              <Image
                internalAsset
                src='/home/about-us/gpass-mission.png'
                alt='Gpass Mission'
                width={768}
                height={512}
                className='w-full h-full rounded-2xl md:rounded-3xl'
              />
            </div>
          </div>
        </div>

        <div className='h-12 md:h-16 lg:h-24'></div>

        {/* vision */}
        <div
          className={clsx(
            'grid grid-cols-1 md:grid-cols-2 items-center',
            'gap-8 md:gap-14 lg:gap-18'
          )}
        >
          {/* mobile */}
          <div className='flex md:hidden gap-4'>
            <Flag size={48} className='flex-shrink-0' />
            <div className='flex flex-col gap-2'>
              <h3 className='text-[1.375rem] leading-snug font-semibold'>
                {dict.vision}
              </h3>
              {dict.visions.length &&
                dict.visions.map((vision, index) => (
                  <div key={index}>
                    <p className='text-neutral-500 text-base leading-normal'>{vision}</p>
                  </div>
                ))}
            </div>
          </div>

          <div
            className={clsx(
              'flex-1 relative aspect-[672/512] md:aspect-auto',
              'w-full h-auto md:h-[45vw] md:max-h-[512px]'
            )}
          >
            <div
              className={clsx(
                'flex-1 relative aspect-3/2 md:aspect-auto',
                'w-full h-auto '
              )}
            >
              <Image
                internalAsset
                src='/home/about-us/gpass-vision.png'
                alt='Gpass Vision'
                width={768}
                height={512}
                className='w-full h-full rounded-2xl md:rounded-3xl'
              />
            </div>
          </div>

          <div className='hidden md:flex flex-col gap-4'>
            <div className='flex items-center gap-2'>
              <Flag size={56} className='flex-shrink-0' />
              <h3 className='text-center text-[1.75rem] leading-snug font-semibold'>
                {dict.vision}
              </h3>
            </div>
            {dict.visions.length &&
              dict.visions.map((vision, index) => (
                <div key={index}>
                  <p className='text-neutral-500 text-base leading-relaxed'>{vision}</p>
                </div>
              ))}
          </div>
        </div>

        <div className='h-12 md:h-16 lg:h-24'></div>

        {/* value */}
        <div
          className={clsx(
            'grid grid-cols-1 md:grid-cols-2 items-center',
            'gap-8 md:gap-14 lg:gap-18'
          )}
        >
          <div className='hidden md:flex flex-col gap-4'>
            <div className='flex items-center gap-2'>
              <BookmarkStar size={56} className='flex-shrink-0' />
              <h3 className='text-center text-[1.75rem] leading-snug font-semibold'>
                {dict.value}
              </h3>
            </div>
            <div
              className={clsx(
                'text-neutral-500 text-base leading-normal pl-4',
                'flex flex-col gap-3 md:gap-4 lg:gap-5'
              )}
            >
              {dict.values.length &&
                dict.values.map((value, index) => {
                  return (
                    <div className='flex items-start gap-3' key={index}>
                      <div className='p-2 rounded-full bg-neutral-50'>
                        <Check size={12} className='flex-shrink-0 text-green-500' />
                      </div>
                      <div>
                        <p className='text-base text-neutral-900 leading-relaxed font-semibold'>
                          {value.title}
                        </p>
                        <p className='text-base text-neutral-500 leading-relaxed font-normal'>
                          {value.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* mobile */}
          <div className='flex md:hidden gap-4'>
            <BookmarkStar size={48} className='flex-shrink-0' />
            <div className='flex flex-col gap-2'>
              <h3 className='text-[1.375rem] leading-snug font-semibold'>{dict.value}</h3>
              <div
                className={clsx(
                  'text-neutral-500 text-base leading-normal',
                  'flex flex-col gap-3 md:gap-4 lg:gap-5'
                )}
              >
                {dict.values.length &&
                  dict.values.map((value, index) => {
                    return (
                      <div className='flex items-start gap-3' key={index}>
                        <div className='p-2 rounded-full bg-neutral-50'>
                          <Check size={12} className='flex-shrink-0 text-green-500' />
                        </div>
                        <div>
                          <p className='text-base text-neutral-900 leading-relaxed font-semibold'>
                            {value.title}
                          </p>
                          <p className='text-base text-neutral-500 leading-relaxed font-normal'>
                            {value.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          <div className={clsx('flex-1 relative aspect-3/2', 'w-full h-auto')}>
            <Image
              internalAsset
              src='/home/about-us/gpass-values.png'
              alt='Gpass Values'
              width={768}
              height={512}
              className='w-full h-full rounded-2xl md:rounded-3xl'
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
