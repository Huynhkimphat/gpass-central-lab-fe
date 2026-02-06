import { UserCheck } from 'lucide-react';

import { Step4SummaryAndSubmit } from '@/app/(form)/application/new/_lib/type';
import { Card, CardContent } from '@/components/ui/card';
import { CollapsibleSection } from '@/components/ui/collapsible-section';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

export interface Step4SectionProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Step4Props {
  data: Step4SummaryAndSubmit;
  sectionProps?: Step4SectionProps;
}

export function Step4({ data, sectionProps }: Step4Props) {
  return (
    <div className='flex flex-col gap-4'>
      {/* Submitted by */}
      <CollapsibleSection
        title={<SectionHeader icon={UserCheck} title='Submitted by' className='mb-0' />}
        defaultOpen={true}
        {...sectionProps}
        className='bg-neutral-100 dark:bg-neutral-900 rounded-xl border-0'
      >
        <div className='p-0'>
          <Card className='shadow-none border-none bg-background rounded-xl'>
            <CardContent className='p-6'>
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
      </CollapsibleSection>
    </div>
  );
}
