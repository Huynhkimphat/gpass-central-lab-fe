import Link from 'next/link';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SharedHeaderProps {
  className?: string;
}

export function Header({ className }: SharedHeaderProps) {
  return (
    <header
      className={cn('sticky top-0 z-50 w-full border-b bg-white shadow-sm', className)}
    >
      <div className='container mx-auto flex h-16 items-center justify-between px-4 md:px-6'>
        <div className='flex items-center'>
          <Image
            internalAsset
            src='/gpass-logo.png'
            alt='Green Passport Logo'
            width={120}
            height={40}
            className='h-10 w-auto'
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
