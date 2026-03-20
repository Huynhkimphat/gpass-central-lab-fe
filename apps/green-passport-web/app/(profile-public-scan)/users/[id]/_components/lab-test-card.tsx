import Image from 'next/image';
import React from 'react';

import {
  CheckCircle2,
  ChevronRight,
  Droplets,
  FlaskConical,
  Info,
  Microscope,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

import { SectionCard } from './section-card';

interface LabTestItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  date: string;
}

const LabTestItem = ({ icon, title, subtitle, date }: LabTestItemProps) => (
  <div className='flex items-start gap-3 py-4'>
    <div className='w-10 h-10 rounded-xl bg-[#F0F9FF] flex items-center justify-center shrink-0 border border-[#E0F2FE]'>
      {icon}
    </div>
    <div className='flex flex-col flex-1 min-w-0'>
      <div className='flex items-center gap-1.5 overflow-hidden'>
        <span className='text-sm font-medium text-[#1A1A1A] truncate'>{title}</span>
        {subtitle && (
          <>
            <Separator orientation='vertical' className='h-3' />
            <span className='text-xs text-[#6B7280] truncate'>{subtitle}</span>
          </>
        )}
      </div>
      <span className='text-sm text-[#9CA3AF] italic mt-0.5'>{date}</span>
      <div className='flex items-center gap-2 mt-2'>
        <Button
          variant='outline'
          size='xs'
          className='rounded-full h-7 text-sm font-semibold bg-transparent border-none text-[#0083DC] hover:bg-[#0083DC]/10 hover:text-[#0083DC]/80'
        >
          See result
          <ChevronRight className='w-3 h-3 ml-0.5' />
        </Button>
      </div>
    </div>
  </div>
);

export const LabTestCard = () => {
  return (
    <div className='flex flex-col gap-4'>
      <h2 className='text-base font-semibold text-[#4B5563] ml-1'>Laboratory test</h2>

      <SectionCard className='p-0 overflow-visible relative bg-white'>
        {/* Green Header */}
        <div className='bg-[#10B981] h-24 w-full rounded-t-2xl relative px-4 pt-2'>
          <Badge className='bg-white border-none text-[#374151] rounded-lg px-4 py-4 text-base font-bold gap-2 shadow-sm hover:bg-white inline-flex items-center mt-2'>
            <div className='w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center shrink-0'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white' />
            </div>
            <span className='whitespace-nowrap'>Safe to export</span>
            <Info className='text-muted-foreground' />
          </Badge>

          {/* Husky Mascot - Positioned to overlap header and content */}
          <div className='absolute right-1 -top-12 w-[140px] h-[140px] z-10 pointer-events-none'>
            <Image
              src='/profile-public-scan/rin-lab-test.png'
              alt='Rin mascot'
              width={140}
              height={140}
              className='object-contain'
              priority
            />
          </div>
        </div>

        {/* Card Content with white overlap */}
        <div className='relative -mt-10 bg-white rounded-t-[32px] p-4 pt-8 flex flex-col gap-4'>
          <h3 className='text-lg font-bold text-[#111827]'>Test results passed</h3>

          <div className='flex flex-col bg-[#F9FAFB] rounded-2xl px-3 border border-[#F3F4F6]'>
            <LabTestItem
              icon={<Microscope className='w-5 h-5 text-[#3B82F6]' />}
              title='Durian check'
              date='Valid from 15 Nov 2026'
            />
            <Separator className='bg-[#E5E7EB]' />
            <LabTestItem
              icon={<FlaskConical className='w-5 h-5 text-[#3B82F6]' />}
              title='Pesticides test'
              date='Valid from 15 Nov 2026'
            />
            <Separator className='bg-[#E5E7EB]' />
            <LabTestItem
              icon={<Droplets className='w-5 h-5 text-[#3B82F6]' />}
              title='Cadmium test'
              subtitle='In soil'
              date='Valid from 15 Nov 2026'
            />
            <Separator className='bg-[#E5E7EB]' />
            <LabTestItem
              icon={<Droplets className='w-5 h-5 text-[#3B82F6]' />}
              title='Cadmium test'
              subtitle='In water'
              date='Valid from 15 Nov 2026'
            />
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
