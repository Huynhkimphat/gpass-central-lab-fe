import { Building2, User } from 'lucide-react';

import { Step2ApplicantInformation } from '@/app/(form)/application/new/_lib/type';
import { useTranslation } from '@/providers/locale-context';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step2Props {
  data: Step2ApplicantInformation;
}

export function Step2({ data }: Step2Props) {
  const { t } = useTranslation();
  if (!data) return null;

  return (
    <div className='space-y-8 pt-6 border-t'>
      {/* Company Information */}
      <div>
        <SectionHeader
          icon={Building2}
          title={t('features.sample_receive.details.company_info')}
          iconClassName='bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400'
        />
        <div className='grid grid-cols-1 gap-y-4'>
          <InfoItem label={t('features.sample_receive.details.company_name_th')} value={data.companyNameTh} />
          <InfoItem label={t('features.sample_receive.details.company_name_en')} value={data.companyNameEn} />
          <InfoItem label={t('features.sample_receive.details.company_address_th')} value={data.companyAddressTh} />
          <InfoItem label={t('features.sample_receive.details.company_address_en')} value={data.companyAddressEn} />
        </div>
      </div>

      {/* Contact Person */}
      <div>
        <SectionHeader
          icon={User}
          title={t('features.sample_receive.details.contact_person')}
          iconClassName='bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'
        />
        <div className='grid grid-cols-1 gap-y-4'>
          <InfoItem label={t('features.sample_receive.details.name')} value={data.contactPersonName} />
          <div className='grid grid-cols-2 gap-4'>
            <InfoItem label={t('features.sample_receive.details.position')} value={data.contactPersonPotision} />
            <InfoItem label={t('features.sample_receive.details.mobile')} value={data.contactPersonMobile || '-'} />
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <InfoItem label={t('features.sample_receive.details.office_tel')} value={data.contactPersonTel || '-'} />
            <InfoItem label={t('features.sample_receive.details.line_id')} value={data.contactPersonLineId || '-'} />
          </div>
          <InfoItem
            label={t('features.sample_receive.details.email')}
            value={data.contactPersonEmail}
            valueClassName='text-blue-600 font-medium underline'
          />
        </div>
      </div>
    </div>
  );
}
