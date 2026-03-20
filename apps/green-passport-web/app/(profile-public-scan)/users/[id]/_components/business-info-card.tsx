import { Calendar, Plane } from 'lucide-react';
import React from 'react';

import { SectionCard } from './section-card';

export const BusinessInfoCard = () => {
  return (
    <SectionCard className='flex flex-col gap-5'>
      <h2 className='text-base font-semibold text-[#6B7280] uppercase tracking-wider'>
        Business information
      </h2>

      <div className='flex flex-col gap-6'>
        {/* Established Since */}
        <div className='flex items-start gap-3'>
          <div className='w-10 h-10 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0 border border-[#E5E7EB]'>
            <Calendar className='w-5 h-5 text-[#374151]' />
          </div>
          <div className='flex flex-col gap-1'>
            <span className='text-sm text-[#6B7280]'>Established since</span>
            <span className='text-lg font-medium text-[#1A1A1A]'>2016</span>
          </div>
        </div>

        {/* Export Markets */}
        <div className='flex items-start gap-3'>
          <div className='w-10 h-10 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0 border border-[#E5E7EB]'>
            <Plane className='w-5 h-5 text-[#374151]' />
          </div>
          <div className='flex flex-col gap-1'>
            <span className='text-sm text-[#6B7280]'>Export markets</span>
            <span className='text-lg font-medium text-[#1A1A1A]'>China, Thailand, Vietnam</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
