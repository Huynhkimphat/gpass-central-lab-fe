import { Building2, Info, ReceiptText, Truck, User } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { InfoItem } from '@/features/application-detail/_components/steps-detail/info-item';
import { SectionHeader } from '@/features/application-detail/_components/steps-detail/section-header';
import {
  byPostOptions,
  formatRequiredReportIn,
  getDisplayNameFromOptions,
  trInformOptions,
} from '@/features/application-submit-form/steps/step4-summary-and-submit/utils';
import { Step1LabTestInformation } from '@/types/application';

interface Step1DetailProps {
  data: Step1LabTestInformation;
}

export function Step1Detail({ data }: Step1DetailProps) {
  if (!data) return null;

  return (
    <div className='flex flex-col gap-4'>
      {/* Company Information */}
      <Card className='shadow-none border-slate-200/60 bg-white rounded-xl'>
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

      {/* Tax Invoice Information */}
      <Card className='shadow-none border-slate-200/60 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader icon={ReceiptText} title='Tax Invoice Information' />
          <div className='space-y-8'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              <InfoItem label='Billing Name' value={data.taxCompanyName} />
              <InfoItem
                label='Tax ID'
                value={data.taxIdentificationNumber}
                valueClassName='font-bold text-slate-900 tracking-widest'
              />
              <InfoItem label='Branch' value={data.branchName} />
            </div>
            <div className='border-t border-slate-100 pt-6'>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6 items-start'>
                <InfoItem
                  label='Billing Address'
                  value={data.taxCompanyAddress}
                  className='md:col-span-2'
                />
                <div className='bg-blue-50/60 border border-blue-100/80 rounded-xl p-4 flex gap-4 items-center'>
                  <div className='bg-white p-1.5 rounded-full shadow-sm'>
                    <Info className='size-4 text-blue-500 shrink-0' />
                  </div>
                  <p className='text-[13px] text-blue-700 font-semibold leading-snug'>
                    Invoice will be generated upon test completion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {/* Test Report Delivery */}
        <Card className='shadow-none border-slate-200/60 bg-white rounded-xl h-full'>
          <CardContent className='p-6'>
            <SectionHeader icon={Truck} title='Test Report Delivery' />
            <div className='grid grid-cols-2 gap-y-8 gap-x-4'>
              <InfoItem
                label='Language'
                value={formatRequiredReportIn(data.requiredReportIn)}
              />
              <InfoItem
                label='Method'
                value={
                  <div className='flex items-center gap-2'>
                    <div className='size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' />
                    <span>
                      {getDisplayNameFromOptions(trInformOptions, data.trInform)} Delivery
                    </span>
                  </div>
                }
              />
              <InfoItem
                label='Original TR Transfer'
                value={data.originalTRTransfer ? 'By hand' : 'Other'}
              />
              <InfoItem
                label='Postal Address'
                value={getDisplayNameFromOptions(byPostOptions, data.byPost)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Person */}
        <Card className='shadow-none border-slate-200/60 bg-white rounded-xl h-full'>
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
