import Image from 'next/image';
import React from 'react';

import { Bug, Database, FlaskConical, ShieldAlert, ShoppingBasket } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

import { SectionCard } from './section-card';

interface RecordItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit?: string;
}

const RecordItem = ({ icon, label, value, unit }: RecordItemProps) => (
  <div className='flex items-start gap-2'>
    <div className='w-10 h-10 rounded-lg flex items-center justify-center shrink-0'>
      {icon}
    </div>
    <div className='flex flex-col'>
      <div className='flex items-baseline gap-0.5'>
        <span className='text-2xl font-semibold text-[#1A1A1A]'>{value}</span>
        {unit && <span className='text-lg text-[#6B7280]'>{unit}</span>}
      </div>
      <span
        className='text-lg font-light text-muted-foreground leading-tight'
        dangerouslySetInnerHTML={{ __html: label }}
      />
    </div>
  </div>
);

export const FarmTransparencyCard = () => {
  return (
    <SectionCard className='flex flex-col gap-6'>
      <div className='flex flex-col gap-3'>
        <h2 className='text-lg font-medium text-[#1A1A1A]'>Farm record transparency</h2>

        <div className='flex items-center gap-4'>
          <Image
            quality={100}
            unoptimized
            src='/profile-public-scan/farm-status-trusted.png'
            alt='Great'
            width={110}
            height={110}
            className='object-cover'
          />
          <div className='flex flex-col gap-2'>
            <Badge className='bg-[#ECFDF5] border-[#D1FAE5] text-[#059669] rounded-lg px-3 py-3'>
              Trusted
            </Badge>
            <p className='text-sm text-muted-foreground font-light italic leading-relaxed tracking-wide'>
              This evaluation depends on how often the farmer records.
            </p>
          </div>
        </div>
      </div>

      <div className='flex flex-col gap-4'>
        <h2 className='text-lg font-medium text-[#1A1A1A]'>Records available</h2>

        <div className='grid grid-cols-2 gap-y-6 gap-x-2'>
          <RecordItem
            icon={
              <Image
                quality={100}
                unoptimized
                src='/profile-public-scan/icon-soil.png'
                alt='Soil management'
                width={40}
                height={40}
                className='object-cover'
              />
            }
            label='Soil <br /> management'
            value='3'
          />
          <RecordItem
            icon={
              <Image
                quality={100}
                unoptimized
                src='/profile-public-scan/icon-origin.png'
                alt='Soil management'
                width={40}
                height={40}
                className='object-cover'
              />
            }
            label='Origin of <br /> Variety'
            value='3'
          />
          <RecordItem
            icon={
              <Image
                quality={100}
                unoptimized
                src='/profile-public-scan/icon-pest.png'
                alt='Soil management'
                width={40}
                height={40}
                className='object-cover'
              />
            }
            label='Pest <br /> infestation'
            value='3'
          />
          <RecordItem
            icon={
              <Image
                quality={100}
                unoptimized
                src='/profile-public-scan/icon-fertilizing.png'
                alt='Soil management'
                width={40}
                height={40}
                className='object-cover'
              />
            }
            label='Fertilizing'
            value='3'
          />
          <RecordItem
            icon={
              <Image
                quality={100}
                unoptimized
                src='/profile-public-scan/icon-management.png'
                alt='Soil management'
                width={40}
                height={40}
                className='object-cover'
              />
            }
            label='Chemical Usage'
            value='3'
          />
          <RecordItem
            icon={
              <Image
                quality={100}
                unoptimized
                src='/profile-public-scan/icon-harvest.png'
                alt='Soil management'
                width={40}
                height={40}
                className='object-cover'
              />
            }
            label='Harvest'
            value='2.4'
            unit='tons'
          />
        </div>
      </div>
    </SectionCard>
  );
};
