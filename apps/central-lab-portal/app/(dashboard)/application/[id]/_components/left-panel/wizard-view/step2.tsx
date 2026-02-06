import { Building2, User } from 'lucide-react';

import { Step2ApplicantInformation } from '@/app/(form)/application/new/_lib/type';
import { Card, CardContent } from '@/components/ui/card';
import { CollapsibleSection } from '@/components/ui/collapsible-section';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

export interface Step2SectionProps {
  company: { open: boolean; onOpenChange: (open: boolean) => void };
  contact: { open: boolean; onOpenChange: (open: boolean) => void };
}

interface Step2Props {
  data: Step2ApplicantInformation;
  sectionProps?: Step2SectionProps;
}

export function Step2({ data, sectionProps }: Step2Props) {
  if (!data) return null;

  return (
    <>
      {/* Company Information */}
      <CollapsibleSection
        title={
          <SectionHeader
            icon={Building2}
            title='Company Information (For Test Report)'
            className='mb-0 text-foreground'
          />
        }
        defaultOpen={true}
        {...sectionProps?.company}
        className='bg-neutral-100 dark:bg-neutral-900 rounded-xl border-0'
      >
        <div className='p-0'>
          <Card className='col-span-1 h-full shadow-none border-none bg-background rounded-xl'>
            <CardContent className='p-6'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12'>
                <InfoItem label='Company Name (Thai)' value={data.companyNameTh} />
                <InfoItem label='Company Name (English)' value={data.companyNameEn} />
                <InfoItem label='Company Address (Thai)' value={data.companyAddressTh} />
                <InfoItem
                  label='Company Address (English)'
                  value={data.companyAddressEn}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </CollapsibleSection>

      {/* Contact Person */}
      <CollapsibleSection
        title={<SectionHeader icon={User} title='Contact Person' className='mb-0' />}
        defaultOpen={true}
        {...sectionProps?.contact}
        className='bg-neutral-100 dark:bg-neutral-900 rounded-xl border-0'
      >
        <div className='p-0'>
          <Card className='col-span-1 h-full shadow-none border-none bg-background rounded-xl'>
            <CardContent className='p-6'>
              <div className='grid grid-cols-2 gap-y-8 gap-x-4'>
                <InfoItem label='Name' value={data.contactPersonName} />
                <InfoItem
                  label='Position'
                  value={data.contactPersonPotision}
                  valueClassName='italic font-medium text-slate-500'
                />
                <InfoItem
                  label='Office / Mobile'
                  value={
                    <div className='flex items-center gap-2'>
                      <span>{data.contactPersonTel || '-'}</span>
                      {data.contactPersonMobile && (
                        <>
                          <span className='text-slate-300'>|</span>
                          <span>{data.contactPersonMobile}</span>
                        </>
                      )}
                    </div>
                  }
                />
                <InfoItem
                  label='Line ID'
                  value={
                    data.contactPersonLineId ? (
                      <span className='px-2 py-0.5 bg-slate-100 rounded-md text-[13px] text-slate-600 font-medium'>
                        {data.contactPersonLineId}
                      </span>
                    ) : (
                      '-'
                    )
                  }
                />
                <InfoItem
                  label='Email'
                  value={data.contactPersonEmail}
                  className='col-span-2'
                  valueClassName='text-blue-600 font-medium'
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </CollapsibleSection>
    </>
  );
}
