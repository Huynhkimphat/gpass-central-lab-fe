import { UserCheck } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { InfoItem } from '@/features/application-detail/_components/steps-detail/info-item';
import { SectionHeader } from '@/features/application-detail/_components/steps-detail/section-header';
import { Step4SummaryAndSubmit } from '@/types/application';

interface Step4Props {
  data: Step4SummaryAndSubmit;
}

export function Step4({ data }: Step4Props) {
  return (
    <div className='flex flex-col gap-4'>
      {/* Submitted by */}
      <Card className='shadow-none border-slate-200/60 bg-white rounded-xl'>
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
  );
}
