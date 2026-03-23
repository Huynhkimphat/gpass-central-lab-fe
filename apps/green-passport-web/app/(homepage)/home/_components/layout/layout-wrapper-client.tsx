'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { ReactNode } from 'react';

import { HashScrollHandler } from './hash-scroll-handler';

interface LayoutClientProps {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}

const hideLayoutPages = ['/cookies', '/terms-and-conditions', '/privacy'];

export default function LayoutClient({ children, header, footer }: LayoutClientProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isEmbed =
    searchParams.get('embedded') === 'true' || searchParams.get('embedded') === '1';

  const isSpecialPage = hideLayoutPages.some((page) => pathname.endsWith(page));
  const hideLayout = isEmbed && isSpecialPage;

  if (hideLayout) {
    return <main className='min-h-screen flex flex-col pb-20'>{children}</main>;
  }

  return (
    <main className='min-h-screen w-full flex flex-col'>
      <HashScrollHandler />
      {header}
      <div className='flex-1 main'>{children}</div>
      {footer}
    </main>
  );
}
