import Image from 'next/image';
import { Suspense } from 'react';

import { getDictionaryWithLocale } from '@/lib/i18n';
import { cn } from '@/lib/utils/tw';

import { LocaleSwitcher } from './locale-switcher';

interface SharedHeaderProps {
  className?: string;
}

export async function Header({ className }: SharedHeaderProps) {
  const { locale } = await getDictionaryWithLocale();

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-white shadow-sm py-2',
        className
      )}
    >
      <div className='container mx-auto flex h-16 items-center justify-between px-4 md:px-6'>
        <div className='flex items-center'>
          <Image
            src='/green-passport-logo.png'
            alt='Green Passport Logo'
            width={140}
            height={64}
            preload
          />
        </div>

        <div className='hidden md:flex items-center'>
          <Suspense fallback={null}>
            <LocaleSwitcher locale={locale} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
