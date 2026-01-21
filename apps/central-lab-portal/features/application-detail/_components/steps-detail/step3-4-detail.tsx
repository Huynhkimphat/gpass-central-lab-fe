import { Settings2, UserCheck } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { InfoItem } from '@/features/application-detail/_components/steps-detail/info-item';
import { SectionHeader } from '@/features/application-detail/_components/steps-detail/section-header';
import {
  paymentOptions,
  testMethodOptions,
} from '@/features/application-submit-form/form-options';
import { getDisplayNameFromOptions } from '@/features/application-submit-form/steps/step4-summary-and-submit/utils';
import { Step3Option, Step4SummaryAndSubmit } from '@/types/application';

interface Step34DetailProps {
  step3Data: Step3Option;
  step4Data: Step4SummaryAndSubmit;
}

export function Step34Detail({ step3Data, step4Data }: Step34DetailProps) {
  return (
    <div className='flex flex-col gap-4'>
      {/* Test Options & Remarks */}
      <Card className='shadow-none border-slate-200/60 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader icon={Settings2} title='Test Options & Remarks' />
          <div className='grid grid-cols-1 md:grid-cols-12 gap-6 items-start'>
            <div className='md:col-span-3'>
              <InfoItem
                label='Test Method'
                value={getDisplayNameFromOptions(
                  testMethodOptions,
                  step3Data?.testMethod
                )}
              />
            </div>
            <div className='md:col-span-3'>
              <InfoItem
                label='Payment'
                value={getDisplayNameFromOptions(paymentOptions, step3Data?.payment)}
              />
            </div>
            <div className='md:col-span-6'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm font-semibold text-slate-400 uppercase'>
                  Remarks
                </span>
                <div className='mt-1 px-4 py-3 bg-primary/5 border border-slate-100 rounded-xl min-h-[48px] flex items-center'>
                  <span className='text-base text-slate-600 italic font-medium'>
                    {step3Data?.remark ? `"${step3Data.remark}"` : '-'}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className='md:col-span-3'>
            <InfoItem
              label='Submitted by'
              value={step4Data?.sendBy}
              valueClassName='text-slate-900 font-bold'
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
