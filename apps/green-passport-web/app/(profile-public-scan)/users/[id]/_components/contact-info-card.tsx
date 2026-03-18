import React from 'react';

import { Mail, MessageSquare, Phone } from 'lucide-react';

import { SectionCard } from './section-card';

interface ContactRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const ContactRow = ({ icon, label, value }: ContactRowProps) => (
  <div className='flex items-start gap-3'>
    <div className='w-8 h-8 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0'>
      {icon}
    </div>
    <div className='flex flex-col'>
      <span className='text-sm text-[#6B7280] leading-tight'>{label}</span>
      <span className='text-sm font-medium text-[#1A1A1A] truncate max-w-[200px]'>
        {value}
      </span>
    </div>
  </div>
);

export const ContactInfoCard = () => {
  return (
    <SectionCard className='flex flex-col gap-4'>
      <div className='flex flex-col gap-4'>
        <h2 className='text-sm font-semibold text-[#1A1A1A]'>Contact information</h2>
      </div>

      <div className='flex flex-col gap-5'>
        <ContactRow
          icon={<Phone className='w-4 h-4 text-[#6B7280]' />}
          label='Business phone no.'
          value='+86 0897917748'
        />
        <ContactRow
          icon={<Mail className='w-4 h-4 text-[#6B7280]' />}
          label='Email'
          value='haven.orchard@gmail.com'
        />
        <ContactRow
          icon={<MessageSquare className='w-4 h-4 text-[#6B7280]' />}
          label='LINE'
          value='jayson_de'
        />
      </div>
    </SectionCard>
  );
};
