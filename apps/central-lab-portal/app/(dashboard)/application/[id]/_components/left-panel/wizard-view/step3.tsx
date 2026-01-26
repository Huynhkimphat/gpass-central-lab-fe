'use client';

import { Settings2 } from 'lucide-react';

import { Step3Option } from '@/app/(form)/application/new/_lib/type';
import {
  getDisplayNameFromOptions,
  paymentOptions,
  testMethodOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { Card, CardContent } from '@/components/ui/card';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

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
