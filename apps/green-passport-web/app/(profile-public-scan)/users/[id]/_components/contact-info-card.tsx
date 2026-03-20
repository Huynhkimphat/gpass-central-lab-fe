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
    <div className='w-10 h-10 rounded-lg bg-[#F9FAFB] flex items-center justify-center shrink-0'>
      {icon}
    </div>
    <div className='flex flex-col'>
      <span className='text-muted-foreground leading-tight'>{label}</span>
      <span className='font-medium text-foreground truncate'>{value}</span>
    </div>
  </div>
);

export const ContactInfoCard = ({
  role = 'farmer',
}: {
  role?: 'farmer' | 'packing_house';
}) => {
  const isPackingHouse = role === 'packing_house';

  return (
    <SectionCard className='flex flex-col gap-4'>
      <div className='flex flex-col gap-4'>
        <h2 className='text-lg font-medium text-foreground'>Contact information</h2>
      </div>

      <div className='flex flex-col gap-5'>
        <ContactRow
          icon={<Phone className='w-4 h-4 text-[#6B7280]' />}
          label='Business phone no.'
          value={isPackingHouse ? '+66 0897917748' : '+86 0897917748'}
        />
        <ContactRow
          icon={<Mail className='w-4 h-4 text-[#6B7280]' />}
          label='Email'
          value={
            isPackingHouse ? 'contact@durianharvests.com' : 'haven.orchard@gmail.com'
          }
        />
        <ContactRow
          icon={<MessageSquare className='w-4 h-4 text-[#6B7280]' />}
          label='LINE'
          value={isPackingHouse ? 'durian_harvests_co' : 'jayson_de'}
        />
      </div>
    </SectionCard>
  );
};
