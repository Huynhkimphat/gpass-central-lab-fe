import Image from 'next/image';
import React from 'react';

import { Star } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

import { SectionCard } from './section-card';

export const FarmInfoCard = () => {
  return (
    <SectionCard className='pt-12 relative'>
      {/* Profile picture (absolute positioning to match design overlap) */}
      <div className='absolute -top-10 w-[100px] h-[100px] rounded-full border border-white bg-white shadow-md p-1'>
        <div className='w-full h-full bg-[#F3F4F6] rounded-full flex items-center justify-center overflow-hidden'>
          {/* Placeholder for farm image */}
          <img
            src='/profile-public-scan/placeholder-farm-avatar.png'
            alt='Haven Durian Orchard'
            className='object-cover'
            width={100}
            height={100}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/80x80?text=Farm';
            }}
          />
        </div>
      </div>

      <div className='flex flex-col gap-2 mt-4'>
        <h1 className='text-xl font-semibold text-[#1A1A1A]'>Haven Durian Orchard</h1>

        <div className='flex items-center gap-1'>
          <div className='flex items-center gap-0.5'>
            <Star className='w-4 h-4 fill-[#F59E0B] text-[#F59E0B]' />
            <span className='text-sm font-semibold text-[#1A1A1A]'>4.9</span>
          </div>
          <div className='w-1 h-1 rounded-full bg-[#D1D5DB]' />
          <span className='text-sm text-[#6B7280]'>20 reviews</span>
        </div>
      </div>

      {/* Stats container */}
      <div className='mt-6 bg-[#F9FAFB] rounded-lg flex items-center justify-between p-3 gap-1'>
        <div className='flex flex-col items-center flex-1'>
          <div className='flex items-baseline gap-0.5'>
            <span className='text-lg font-bold text-[#1A1A1A]'>12</span>
            <span className='text-sm text-[#6B7280]'>tons</span>
          </div>
          <span className='text-sm text-[#6B7280]'>Total sold</span>
        </div>

        <Separator orientation='vertical' className='h-8' />

        <div className='flex flex-col items-center flex-1'>
          <span className='text-lg font-bold text-[#1A1A1A]'>482</span>
          <span className='text-sm text-[#6B7280]'>Orders</span>
        </div>

        <Separator orientation='vertical' className='h-8' />

        <div className='flex flex-col items-center flex-1'>
          <span className='text-sm font-medium text-[#10B981]'>90% fulfilled</span>
        </div>
      </div>

      {/* Owner info */}
      <div className='mt-6 flex items-center gap-3'>
        <Avatar size='lg'>
          <AvatarImage src='/profile-public-scan/placeholder-farm-owner.png' />
          <AvatarFallback>NP</AvatarFallback>
        </Avatar>
        <div className='flex flex-col'>
          <div className='flex items-center gap-1.5'>
            <span className='text-sm font-semibold text-[#1A1A1A]'>Mr. Nirran Patel</span>
          </div>
          <div className='flex items-center gap-1.5'>
            <div className='w-1 h-1 rounded-full bg-[#D1D5DB]' />
            <span className='text-xs text-[#6B7280]'>Owner</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
