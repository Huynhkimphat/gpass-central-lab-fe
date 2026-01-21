'use client';

import Link from 'next/link';

import Image from '@/components/image';
import { cn } from '@/lib/utils';

interface SharedFooterProps {
  className?: string;
}

export function Footer({ className }: SharedFooterProps) {
  return (
    <footer
      className={cn('sticky bottom-0 z-40 w-full border-t bg-white shadow-lg', className)}
    >
      <div className='container mx-auto px-4 py-6 md:px-6'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8'>
          <div className='flex-shrink-0'>
            <Image
              internalAsset
              src='/gpass-footer-logo.png'
              alt='Green Passport Footer Logo'
              width={150}
              height={50}
              className='h-12 w-auto'
            />
          </div>

          <div className='text-center md:text-left flex-1'>
            <p className='text-base text-gray-700 md:text-base'>
              Give the Green Passport app a go for a complete experience!
            </p>
          </div>

          <div className='flex flex-row items-center gap-3 flex-shrink-0'>
            <Link
              href='https://play.google.com/store'
              target='_blank'
              rel='noopener noreferrer'
              className='transition-opacity hover:opacity-80'
            >
              <Image
                internalAsset
                src='/google-play-logo.png'
                alt='Get it on Google Play'
                width={135}
                height={40}
                className='h-10 w-auto'
              />
            </Link>

            <Link
              href='https://apps.apple.com'
              target='_blank'
              rel='noopener noreferrer'
              className='transition-opacity hover:opacity-80'
            >
              <Image
                internalAsset
                src='/apple-store-logo.png'
                alt='Download on the App Store'
                width={135}
                height={40}
                className='h-10 w-auto'
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
