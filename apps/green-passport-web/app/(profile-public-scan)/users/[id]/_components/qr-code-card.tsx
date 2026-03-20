import Image from 'next/image';
import React from 'react';

import { Download, QrCode } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { SectionCard } from './section-card';

export const QrCodeCard = () => {
  return (
    <SectionCard className='flex flex-col items-center gap-6 py-8'>
      <div className='flex flex-col items-center gap-2 text-center'>
        <h2 className='text-lg font-bold text-[#1A1A1A]'>Share Packing House Profile</h2>
        <p className='text-sm text-[#6B7280] max-w-[240px]'>
          Scan to verify packing house or trace shipments
        </p>
      </div>

      {/* QR Code Placeholder */}
      <div className='w-48 h-48 bg-white rounded-2xl border-2 border-[#F3F4F6] p-4 flex items-center justify-center relative shadow-sm'>
        <QrCode className='w-full h-full text-[#1A1A1A] opacity-80' />
        {/* Profile Avatar in Center (optional but looks nice like Figma) */}
        <div className='absolute inset-0 flex items-center justify-center'>
          <div className='w-10 h-10 bg-white rounded-full border border-white shadow-sm overflow-hidden p-0.5'>
            <Image
              src='/profile-public-scan/placeholder-packinghouse-avatar.png'
              alt='Logo'
              className='object-cover'
              width={40}
              height={40}
            />
          </div>
        </div>
      </div>

      <Button
        variant='outline'
        className='w-full bg-background rounded-full h-12 border-border text-muted-foreground font-medium gap-2 mt-2 flex items-center justify-center'
      >
        <span>Save QR code</span>
        <Download className='w-4 h-4' />
      </Button>
    </SectionCard>
  );
};
