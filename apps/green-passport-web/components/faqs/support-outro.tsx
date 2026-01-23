import Link from 'next/link';
import { FC } from 'react';

import { ArrowUpRight } from 'lucide-react';

import Image from '@/components/image';
import { serverTranslation } from '@/lib/i18n.server';
import { cn } from '@/lib/utils';

const line = '@propass-support';

export const SupportOutro: FC = async () => {
  const { messages } = await serverTranslation();
  const dict = messages.faqPage.outro;

  return (
    <section className='container pt:0 md:pt-10'>
      <div
        className={cn(
          'bg-no-repeat bg-center bg-cover outro-bg',
          'py-[62px] px-6 rounded-t-3xl xl:py-20 xl:px-20 xl:rounded-t-4xl',
          'flex flex-col lg:flex-row gap-6 lg:gap-12 justify-between items-center lg:items-start'
        )}
      >
        <div className='flex flex-col gap-3 text-center lg:text-left'>
          <h4
            className='text-2xl md:text-[28px] font-semibold text-white leading-[135%] font-poppins'
            dangerouslySetInnerHTML={{ __html: dict.title }}
          />
          <p
            className='text-sm md:text-base text-white leading-[140%]'
            dangerouslySetInnerHTML={{ __html: dict.description }}
          />
        </div>
        <div className='flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 justify-center w-full md:w-90'>
          <Link
            href='https://line.me/R/ti/p/%40469qqghi'
            target='_blank'
            className='w-full max-w-sm p-4 rounded-lg flex relative bg-white hover:bg-blue-50'
          >
            <div className='flex items-center gap-3 flex-1'>
              <Image
                internalAsset
                src='/line.svg'
                width={40}
                height={40}
                alt='line'
                quality={100}
              />
              <div className='flex-1'>
                <div className='text-sm xl:text-base font-semibold'>{dict.lineTitle}</div>
                <div className='text-sm xl:text-base text-neutral-500'>{line}</div>
              </div>
            </div>
            <ArrowUpRight className='flex-shrink-0 absolute right-4 top-4' size={24} />
          </Link>
        </div>
      </div>
    </section>
  );
};
