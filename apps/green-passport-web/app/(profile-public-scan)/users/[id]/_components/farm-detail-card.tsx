import Image from 'next/image';
import React from 'react';

import { Boxes, Calendar, Layout, MapPin } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

import { SectionCard } from './section-card';

export const FarmDetailCard = () => {
  return (
    <SectionCard className='flex flex-col gap-6'>
      <div className='flex flex-col gap-4'>
        <h2 className='text-sm font-semibold text-[#1A1A1A]'>Farm detail</h2>

        <div className='flex flex-col gap-4'>
          <div className='flex items-start gap-3'>
            <div className='w-8 h-8 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0'>
              <Boxes className='w-4 h-4 text-[#6B7280]' />
            </div>
            <div className='flex flex-col'>
              <span className='text-sm text-[#6B7280]'>Farm size</span>
              <span className='text-sm font-medium text-[#1A1A1A]'>500 rai</span>
            </div>
          </div>

          <div className='flex items-start gap-3'>
            <div className='w-8 h-8 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0'>
              <Calendar className='w-4 h-4 text-[#6B7280]' />
            </div>
            <div className='flex flex-col'>
              <span className='text-sm text-[#6B7280]'>Established since</span>
              <span className='text-sm font-medium text-[#1A1A1A]'>2015</span>
            </div>
          </div>

          <div className='flex items-start gap-3'>
            <div className='w-8 h-8 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0'>
              <MapPin className='w-4 h-4 text-[#6B7280]' />
            </div>
            <div className='flex flex-col'>
              <span className='text-sm text-[#6B7280]'>Location</span>
              <span className='text-sm font-medium text-[#1A1A1A] leading-tight'>
                Bang Bua Thong, Nonthaburi Province
              </span>
            </div>
          </div>

          <div className='flex items-start gap-3'>
            <div className='w-8 h-8 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0'>
              <Layout className='w-4 h-4 text-[#6B7280]' />
            </div>
            <div className='flex flex-col'>
              <span className='text-sm text-[#6B7280]'>Program joined</span>
              <span className='text-sm font-medium text-[#1A1A1A]'>GAPMAN</span>
            </div>
          </div>
        </div>
      </div>

      <div className='flex flex-col gap-4'>
        <h2 className='text-sm font-semibold text-[#1A1A1A]'>Key crops</h2>

        <div className='flex items-start gap-3'>
          <div className='w-8 h-8 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0'>
            {/* Durian placeholder icon */}
            <Image
              src='/profile-public-scan/durian-crop.png'
              alt='Durian'
              className='object-cover'
              width={38}
              height={38}
            />
          </div>
          <div className='flex flex-col gap-2'>
            <span className='text-sm font-medium text-[#1A1A1A]'>Durian</span>
            <div className='flex flex-wrap gap-2'>
              <Badge
                variant='outline'
                className='bg-[#E0F2FE] border-[#BAE6FD] text-[#0284C7] rounded-lg'
              >
                Mongthong
              </Badge>
              <Badge
                variant='outline'
                className='bg-[#E0F2FE] border-[#BAE6FD] text-[#0284C7] rounded-lg'
              >
                Kanyao
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
