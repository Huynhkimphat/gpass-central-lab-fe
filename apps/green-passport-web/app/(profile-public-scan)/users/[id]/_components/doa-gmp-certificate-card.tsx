import Image from 'next/image';
import React from 'react';

import { CheckCircle2, ChevronRight, FileText } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

import { SectionCard } from './section-card';

interface CertificateSectionProps {
  title: string;
  id: string;
  companyName: string;
  validFrom: string;
  validTill: string;
  buttonText: string;
  certificateImage: string;
}

const CertificateSection = ({
  title,
  id,
  companyName,
  validFrom,
  validTill,
  buttonText,
  certificateImage,
}: CertificateSectionProps) => (
  <div className='flex flex-col gap-4'>
    <div className='flex flex-col gap-4'>
      <h2 className='text-sm font-semibold text-[#1A1A1A]'>{title}</h2>
    </div>

    <div className='relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm'>
      {/* Gradient Header */}
      <div
        className='h-12 w-full'
        style={{ background: 'linear-gradient(90deg, #00D7D2 0%, #0083DC 100%)' }}
      >
        <div className='p-3'>
          <Badge className='w-fit bg-white text-muted-foreground border-none rounded-md px-2.5 py-3 text-sm font-medium gap-1.5 shadow-sm'>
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
        <div className='absolute right-6 top-16 -translate-y-1/2 w-24 h-24'>
          <Image
            src={certificateImage}
            alt={`${title} badge`}
            className='w-full h-full object-contain'
            width={104}
            height={106}
          />
        </div>

        <div className='flex flex-col gap-1 z-10'>
          <div className='flex items-baseline gap-1.5'>
            <span className='text-lg font-medium text-fore tracking-tight'>{id}</span>
          </div>
          <span className='text-lg text-muted-foreground font-light'>{companyName}</span>
        </div>

        <div className='grid grid-cols-3 gap-4 z-10'>
          <div className='flex flex-col'>
            <span className='text-sm text-muted-foreground leading-tight'>
              Valid from
            </span>
            <span className='text-sm text-foreground'>{validFrom}</span>
          </div>
          <div className='flex flex-col'>
            <span className='text-sm text-muted-foreground leading-tight'>
              Valid till
            </span>
            <span className='text-sm text-foreground'>{validTill}</span>
          </div>
        </div>
      </div>
    </div>

    <Button
      variant='outline'
      className='w-full bg-background rounded-full h-12 border-border text-muted-foreground font-medium gap-2 mt-2 flex items-center justify-center'
    >
      <span className='mr-auto'>{buttonText}</span>
      <FileText className='w-4 h-4 ml-2' />
    </Button>
  </div>
);

export const DoaGmpCertificateCard = () => {
  return (
    <SectionCard className='flex flex-col gap-4'>
      {/* DOA Section */}
      <CertificateSection
        title='DOA registration'
        id='DOA 50000 99 010428'
        companyName='Durian Harvests Co.'
        validFrom='24/12/2025'
        validTill='24/12/2026'
        buttonText='View DOA document'
        certificateImage='/profile-public-scan/doa-badge.png'
      />

      <Separator className='bg-border w-full h-[1px]' orientation='horizontal' />

      {/* GMP Section */}
      <CertificateSection
        title='GMP certificate'
        id='29847'
        companyName='Durian Harvests Co.'
        validFrom='24/12/2025'
        validTill='24/12/2026'
        buttonText='View GMP certificate'
        certificateImage='/profile-public-scan/gmp-badge.png'
      />
    </SectionCard>
  );
};
