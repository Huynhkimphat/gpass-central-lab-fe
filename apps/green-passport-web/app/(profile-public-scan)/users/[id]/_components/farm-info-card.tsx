import Image from 'next/image';
import React from 'react';

import { MapPin } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

import { SectionCard } from './section-card';
import { StarIcon } from './star-icon';

interface FarmInfoCardProps {
  role?: 'farmer' | 'packing_house';
}

export const FarmInfoCard = ({ role = 'farmer' }: FarmInfoCardProps) => {
  const isPackingHouse = role === 'packing_house';

  return (
    <SectionCard className='pt-12 relative'>
      {/* Profile picture (absolute positioning to match design overlap) */}
      <div className='absolute -top-16 w-[110px] h-[110px] rounded-full border border-white bg-white shadow-md p-0.5'>
        <div className='w-full h-full bg-[#F3F4F6] rounded-full flex items-center justify-center overflow-hidden'>
          {/* Placeholder for farm image */}
          <img
            src={
              isPackingHouse
                ? '/profile-public-scan/placeholder-packinghouse-avatar.png'
                : '/profile-public-scan/placeholder-farm-avatar.png'
            }
            alt={isPackingHouse ? 'Durian Harvests Co.' : 'Haven Durian Orchard'}
            className='object-cover'
            width={100}
            height={100}
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                `https://placehold.co/80x80?text=${isPackingHouse ? 'PH' : 'Farm'}`;
            }}
          />
        </div>
      </div>

      <div className='flex flex-col gap-2 mt-4'>
        <h1 className='text-xl font-medium text-[#1A1A1A]'>
          {isPackingHouse ? 'Durian Harvests Co.' : 'Haven Durian Orchard'}
        </h1>

        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-1'>
            <div className='flex items-center gap-2'>
              <StarIcon className='w-4 h-4 text-[#FBBF24]' />
              <span className='text-xl font-medium text-[#1A1A1A]'>4.9</span>
            </div>
            <div className='w-1 h-1 rounded-full bg-[#D1D5DB]' />
            <span className='text-sm text-[#6B7280]'>20 reviews</span>
          </div>

          {isPackingHouse && (
            <div className='flex items-center gap-1.5 text-[#6B7280]'>
              <MapPin className='w-4 h-4' />
              <span className='text-sm'>Chanthaburi, Thailand</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats container */}
      <div className='mt-6 bg-[#F9FAFB] rounded-lg flex items-center justify-between p-3 gap-1'>
        <div className='flex flex-col items-center flex-1'>
          <div className='flex items-baseline gap-0.5'>
            <span className='text-3xl font-medium text-[#1A1A1A]'>0</span>
            <span className='text-sm text-[#6B7280]'>kg</span>
          </div>
          <span className='text-xs text-center text-foreground font-medium'>
            {isPackingHouse ? 'Capacity per day' : 'Total sold'}
          </span>
        </div>

        <Separator orientation='vertical' className='h-8 w-0.5 bg-border' />

        <div className='flex flex-col items-center flex-1'>
          <span className='text-3xl font-medium text-[#1A1A1A]'>0</span>
          <span className='text-xs text-center text-foreground font-medium'>
            {isPackingHouse ? 'Trade quantity' : 'Orders'}
          </span>
        </div>
      </div>

      {/* Owner info */}
      <div className='mt-6 flex items-center gap-3'>
        <Avatar size='lg'>
          <AvatarImage
            src={
              isPackingHouse
                ? '/profile-public-scan/placeholder-packinghouse-owner.png'
                : '/profile-public-scan/placeholder-farm-owner.png'
            }
          />
          <AvatarFallback>{isPackingHouse ? 'AC' : 'NP'}</AvatarFallback>
        </Avatar>
        <div className='flex items-center gap-2'>
          <div className='flex items-center gap-1.5'>
            <span className='text-lg font-medium text-[#1A1A1A]'>
              {isPackingHouse ? 'Mr. Anurak Chaiyaporn' : 'Mr. Nirran Patel'}
            </span>
          </div>
          <div className='flex items-center gap-1.5'>
            <div className='w-1 h-1 rounded-full bg-[#D1D5DB]' />
            <span className='text-sm text-[#6B7280]'>Owner</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
