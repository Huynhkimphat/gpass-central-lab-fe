import { Building2, User } from 'lucide-react';

import { Step2ApplicantInformation } from '@/app/(form)/application/new/_lib/type';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step2Props {
  data: Step2ApplicantInformation;
}

export function Step2({ data }: Step2Props) {
  if (!data) return null;

  return (
    <div className='space-y-8 pt-6 border-t'>
      {/* Company Information */}
      <div>
        <SectionHeader
          icon={Building2}
          title='Company Information'
          iconClassName='bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400'
        />
        <div className='grid grid-cols-1 gap-y-4'>
          <InfoItem label='Company Name (Thai)' value={data.companyNameTh} />
          <InfoItem label='Company Name (English)' value={data.companyNameEn} />
          <InfoItem label='Company Address (Thai)' value={data.companyAddressTh} />
          <InfoItem label='Company Address (English)' value={data.companyAddressEn} />
        </div>
      </div>

      {/* Contact Person */}
      <div>
        <SectionHeader
          icon={User}
          title='Contact Person'
          iconClassName='bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'
        />
        <div className='grid grid-cols-1 gap-y-4'>
          <InfoItem label='Name' value={data.contactPersonName} />
          <div className='grid grid-cols-2 gap-4'>
            <InfoItem label='Position' value={data.contactPersonPotision} />
            <InfoItem label='Mobile' value={data.contactPersonMobile || '-'} />
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <InfoItem label='Office Tel' value={data.contactPersonTel || '-'} />
            <InfoItem label='Line ID' value={data.contactPersonLineId || '-'} />
          </div>
          <InfoItem
            label='Email'
            value={data.contactPersonEmail}
            valueClassName='text-blue-600 font-medium underline'
          />
        </div>
      </div>
    </div>
  );
}
