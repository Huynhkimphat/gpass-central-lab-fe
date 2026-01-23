import Link from 'next/link';

import Image from '@/components/image';
import { Description, Title } from '@/components/typography';
import { Button } from '@/components/ui/button';
import { serverTranslation } from '@/lib/i18n.server';

export const NotFound = async () => {
  const { messages } = await serverTranslation();
  const dict = messages.notfound;

  return (
    <div className='flex-1 w-full max-w-[1376px] mx-auto flex items-center flex-col mt-(--header-height-mobile) py-16 pb-16 lg:mt-0 xl:pt-0 xl:pb-0 lg:flex-row'>
      <div className='w-full flex-1 lg:py-24 lg:px-8 flex justify-center items-center'>
        <div className='max-w-[528px] relative scale-90 lg:scale-100'>
          <Image
            internalAsset
            src='/404-bg-overlay.png'
            width={768}
            height={768}
            alt='overlay'
            className='absolute top-0 left-0 -translate-x-[calc(50%-10px)] -translate-y-[calc(50%-20px)] -z-1 w-3xl h-3xl hidden lg:block'
          />
          <Title content={dict.title} className='font-poppins mb-4' />
          <Description content={dict.description} className='mb-10' />
          <Link href={'/' as any}>
            <Button
              variant='outline'
              className='rounded-lg border-blue-500 text-blue-500'
            >
              {dict.backToHome}
              <Image internalAsset src='/home.svg' width={22} height={22} alt='Home' />
            </Button>
          </Link>
        </div>
      </div>
      <div className='w-full flex-1 p-5 lg:p-8 mt-16 lg:mt-0'>
        <Image
          internalAsset
          src='/404-image-mobile.png'
          width={361}
          height={240}
          alt='Banner'
          className='w-full h-auto aspect-[361/240] max-w-[528px] mx-auto object-cover rounded-2xl lg:hidden'
        />
        <Image
          internalAsset
          src='/404-image-pc.png'
          width={688}
          height={912}
          alt='Banner'
          className='w-full max-w-[688px] h-[calc(80vh)] max-h-[912px] object-cover rounded-2xl hidden lg:block'
        />
      </div>
    </div>
  );
};
