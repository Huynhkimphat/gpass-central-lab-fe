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

interface Step3Props {
  data: Step3Option;
}

export function Step3({ data }: Step3Props) {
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
                value={getDisplayNameFromOptions(testMethodOptions, data?.testMethod)}
              />
            </div>
            <div className='md:col-span-3'>
              <InfoItem
                label='Payment'
                value={getDisplayNameFromOptions(paymentOptions, data?.payment)}
              />
            </div>
            <div className='md:col-span-6'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm font-semibold text-slate-400 uppercase'>
                  Remarks
                </span>
                <div className='mt-1 px-4 py-3 bg-primary/5 border border-slate-100 rounded-xl min-h-[48px] flex items-center'>
                  <span className='text-base text-slate-600 italic font-medium'>
                    {data?.remark ? `"${data.remark}"` : '-'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
