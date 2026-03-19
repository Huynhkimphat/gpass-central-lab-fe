import { Kanit } from 'next/font/google';
import React from 'react';

import { cn } from '@/lib/utils';

const kanit = Kanit({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['thai', 'latin'],
  display: 'swap',
  variable: '--font-kanit',
});

interface ProfilePublicScanLayoutProps {
  children: React.ReactNode;
}

export default function ProfilePublicScanLayout({ children }: ProfilePublicScanLayoutProps) {
  return (
    <div className={cn(kanit.variable, 'font-kanit min-h-screen bg-[#F9FAFB] flex justify-center')}>
      <div className='w-full max-w-md bg-[#F9FAFB] min-h-screen relative overflow-x-hidden'>
        {children}
      </div>
    </div>
  );
}
