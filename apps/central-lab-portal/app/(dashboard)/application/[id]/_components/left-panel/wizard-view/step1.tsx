import { Building2, FlaskConical, User } from 'lucide-react';

import { Step1LabTestInformation } from '@/app/(form)/application/new/_lib/type';
import {
  centralLabBranchOptions,
  getDisplayNameFromOptions,
  getSubPlanDisplayNames,
  labServiceOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { formatNumber } from '@/utils/number';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step1Props {
  data: Step1LabTestInformation;
}

export function Step1({ data }: Step1Props) {
  if (!data) return null;

  const serviceOption = labServiceOptions.find((opt) => opt.value === data.labService);
  const subPlanNames = getSubPlanDisplayNames(data.labService ?? '', data.subPlans ?? []);
  const totalPrice =
    data.serviceTotalPrice != null ? formatNumber(data.serviceTotalPrice) : null;

  return (
    <div className='flex flex-col gap-4'>
      {/* Service & Sample */}
      <Card className='shadow-none border-slate-200 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader icon={FlaskConical} title='Service & Sample Information' />
          <div className='grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12'>
            <InfoItem
              label='Lab Service'
              value={getDisplayNameFromOptions(labServiceOptions, data.labService ?? '')}
            />
            <InfoItem label='Estimate Time' value={serviceOption?.testingTime ?? '-'} />
            <InfoItem
              label='Central Lab Branch'
              value={getDisplayNameFromOptions(
                centralLabBranchOptions,
                data.centralLabBranch ?? ''
              )}
            />
            <InfoItem label='Selected Sub-plans' value={subPlanNames} />
            <InfoItem label='Sample Name' value={data.sampleName ?? '-'} />
            <InfoItem
              label='Quantity (KG)'
              value={data.sampleQuantity != null ? String(data.sampleQuantity) : '-'}
            />
            <InfoItem label='GAP Number' value={data.gapNumber ?? '-'} />
            <InfoItem
              label='Total Estimate Cost'
              value={totalPrice != null ? `฿${totalPrice}` : '-'}
            />
          </div>
        </CardContent>
      </Card>

      {/* Company Information */}
      <Card className='shadow-none border-slate-200 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader icon={Building2} title='Company Information (For Test Report)' />
          <div className='grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12'>
            <InfoItem label='Company Name (Thai)' value={data.companyNameTh} />
            <InfoItem label='Company Name (English)' value={data.companyNameEn} />
            <InfoItem label='Company Address (Thai)' value={data.companyAddressTh} />
            <InfoItem label='Company Address (English)' value={data.companyAddressEn} />
          </div>
        </CardContent>
      </Card>

      {/* Bottom Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {/* Contact Person */}
        <Card className='shadow-none border-slate-200 bg-white rounded-xl h-full'>
          <CardContent className='p-6'>
            <SectionHeader icon={User} title='Contact Person' />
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
    </div>
  );
}
