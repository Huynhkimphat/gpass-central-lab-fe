import Image from 'next/image';
import React from 'react';

import { CheckCircle2, ChevronRight, FileText } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { SectionCard } from './section-card';

export const GapCertificateCard = () => {
  return (
    <SectionCard className='flex flex-col gap-4'>
      <div className='flex flex-col gap-4'>
        <h2 className='text-sm font-semibold text-[#1A1A1A]'>GAP certificate</h2>
      </div>

      <div className='relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm'>
        {/* Gradient Header */}
        <div
          className='h-12 w-full'
          style={{ background: 'linear-gradient(90deg, #00D7D2 0%, #0083DC 100%)' }}
        >
          <div className='p-3'>
            <Badge className='w-fit bg-white border-none text-foreground rounded-md px-2.5 py-3 text-xs font-semibold gap-1.5 shadow-sm'>
              <div className='w-3.5 h-3.5 rounded-full bg-[#10B981] flex items-center justify-center'>
                <CheckCircle2 className='w-2.5 h-2.5 text-white' />
              </div>
              Valid
            </Badge>
          </div>
        </div>

        {/* Certificate inner card content */}
        <div className='p-4 pt-6 bg-white flex flex-col gap-4 relative'>
          {/* GAP Logo Badge */}
          <div className='absolute right-2 top-28 -translate-y-1/2 w-24 h-24'>
            <Image
              src='/profile-public-scan/gap-valid-badge.png'
              alt='GAP Valid'
              className='w-full h-full object-contain'
              width={104}
              height={106}
            />
          </div>

          <div className='flex flex-col gap-1 z-10'>
            <div className='flex items-baseline gap-1.5'>
              <span className='text-sm text-[#6B7280] font-medium'>AC</span>
              <span className='text-base font-bold text-[#1A1A1A] tracking-tight'>
                937432094723094702394723
              </span>
            </div>
            <span className='text-sm text-[#6B7280] font-medium'>Mr. Nirran Patel</span>
          </div>

          <div className='grid grid-cols-3 gap-4 z-10'>
            <div className='flex flex-col'>
              <span className='text-xs text-[#9CA3AF] font-medium leading-tight'>
                Valid from
              </span>
              <span className='text-sm font-semibold text-[#4B5563]'>24/12/2025</span>
            </div>
            <div className='flex flex-col'>
              <span className='text-xs text-[#9CA3AF] font-medium leading-tight'>
                Valid till
              </span>
              <span className='text-sm font-semibold text-[#4B5563]'>24/12/2026</span>
            </div>
          </div>
        </div>

        {/* Farm info footer in certificate */}
        <div className='p-4 bg-[#F3F4F6] border-t border-[#F3F4F6] flex items-center justify-between gap-2'>
          <div className='flex items-center gap-3'>
            <div className='h-10 w-10 rounded-full overflow-hidden border border-white shadow-sm'>
              <img
                src='/profile-public-scan/placeholder-farm-avatar.png'
                alt='Farm Avatar'
                className='w-full h-full object-cover'
              />
            </div>
            <div className='flex flex-col'>
              <span className='text-sm font-bold text-[#1A1A1A]'>
                Haven Durian Orchard
              </span>
              <span className='text-sm text-muted-foreground  truncate max-w-[200px]'>
                Bang Bua Thong, Nonthaburi Province
              </span>
            </div>
          </div>
        </div>
      </div>

      <Button
        variant='outline'
        className='w-full bg-background rounded-full h-12 border-[#E5E7EB] text-[#4B5563] font-bold gap-2 mt-2 flex items-center justify-center'
      >
        <span className='text-sm'>View full certificate</span>
        <FileText className='w-4 h-4' />
      </Button>
    </SectionCard>
  );
};
