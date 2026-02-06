import { UserCheck } from 'lucide-react';

import { Step4SummaryAndSubmit } from '@/app/(form)/application/new/_lib/type';
import { Card, CardContent } from '@/components/ui/card';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step4Props {
  data: Step4SummaryAndSubmit;
}

export function Step4({ data }: Step4Props) {
  return (
    <div className='flex flex-col gap-4'>
      {/* Submitted by */}
      <div className='bg-neutral-100 dark:bg-neutral-900 rounded-xl p-4'>
        <Card className='shadow-none border-none bg-white rounded-xl'>
          <CardContent className='p-6'>
            <SectionHeader icon={UserCheck} title='Submitted by' />
            <div className='grid grid-cols-1 md:grid-cols-12 gap-6 items-start'>
              <div className='md:col-span-3'>
                <InfoItem
                  label='Submitted by'
                  value={data?.sendBy}
                  valueClassName='text-slate-900 font-bold'
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
