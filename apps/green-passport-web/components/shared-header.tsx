import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@dt/base-ui/components/button';

import { cn } from '@/lib/utils/tw';

interface SharedHeaderProps {
  className?: string;
}

export function SharedHeader({ className }: SharedHeaderProps) {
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
            src='/gpass-logo.png'
            alt='Green Passport Logo'
            width={120}
            height={48}
          />
        </div>

        <div className='md:hidden'>
          <Link href={'/' as any}>
            <Button className='inline-flex h-8 items-center justify-center rounded-md bg-[#009F4B] px-2.5 text-base font-medium text-white transition-colors hover:bg-[#008A3F]'>
              Open App
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
