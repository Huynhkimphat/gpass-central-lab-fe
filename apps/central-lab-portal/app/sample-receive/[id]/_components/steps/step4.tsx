import { UserCheck } from 'lucide-react';

import { Step4SummaryAndSubmit } from '@/app/(form)/application/new/_lib/type';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step4Props {
  data: Step4SummaryAndSubmit;
}

export function Step4({ data }: Step4Props) {
  if (!data) return null;

  return (
    <div className='pt-6 border-t'>
      <SectionHeader
        icon={UserCheck}
        title='Submitted by'
        iconClassName='bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'
      />
      <div className='grid grid-cols-1'>
        <InfoItem label='Submitted by' value={data?.sendBy} valueClassName='font-bold' />
      </div>
    </div>
  );
}
