import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils/tw';

interface SharedFooterProps {
  className?: string;
}

export function PostFooter({ className }: SharedFooterProps) {
  return (
    <footer className={cn('w-full bg-white shadow-lg rounded-lg', className)}>
      <div className='container mx-auto !p-6'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 flex-wrap'>
          <div className='flex-shrink-0'>
            <Image
              src='/gpass-footer-logo.png'
              alt='Green Passport Footer Logo'
              width={300}
              height={100}
              className='h-12 w-auto object-contain'
              priority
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
                src='/google-play-logo.png'
                alt='Get it on Google Play'
                width={270}
                height={80}
                className='h-10 w-auto object-contain'
              />
            </Link>

            <Link
              href='https://apps.apple.com'
              target='_blank'
              rel='noopener noreferrer'
              className='transition-opacity hover:opacity-80'
            >
              <Image
                src='/apple-store-logo.png'
                alt='Download on the App Store'
                width={270}
                height={80}
                className='h-10 w-auto object-contain'
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
