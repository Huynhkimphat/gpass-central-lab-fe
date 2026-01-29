import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@dt/base-ui/components/button';

import { serverTranslation } from '@/lib/i18n.server';

import { Description, Title } from './typography';

export const NotFound = async () => {
  const { messages } = await serverTranslation();
  const dict = messages.notfound;

  return (
    <div className='flex-1 w-full max-w-[1376px] mx-auto flex items-center flex-col mt-(--header-height-mobile) py-16 pb-16 lg:mt-0 xl:pt-0 xl:pb-0 lg:flex-row'>
      <div className='w-full flex-1 lg:py-24 lg:px-8 flex justify-center items-center'>
        <div className='max-w-[528px] relative scale-90 lg:scale-100'>
          <Title content={dict.title} className='font-poppins mb-4' />
          <Description content={dict.description} className='mb-10' />
        </div>
      </div>
    </div>
  );
};
