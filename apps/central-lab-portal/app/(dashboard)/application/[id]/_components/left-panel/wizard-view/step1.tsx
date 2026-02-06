import { FlaskConical } from 'lucide-react';

import { Step1ServiceSelection } from '@/app/(form)/application/new/_lib/type';
import {
  centralLabBranchOptions,
  getDisplayNameFromOptions,
  getSubPlanDisplayNames,
  labServiceOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import { formatNumber } from '@/utils/number';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

export interface Step1SectionProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Step1Props {
  data: Step1ServiceSelection;
  sectionProps?: Step1SectionProps;
}

export function Step1({ data, sectionProps }: Step1Props) {
  if (!data) return null;

  const serviceOption = labServiceOptions.find((opt) => opt.value === data.labService);
  const subPlanNames = getSubPlanDisplayNames(data.labService ?? '', data.subPlans ?? []);
  const totalPrice =
    data.serviceTotalPrice != null ? formatNumber(data.serviceTotalPrice) : null;

  return (
    <div className='flex flex-col gap-4'>
      {/* Service & Sample */}
      <CollapsibleSection
        title={
          <SectionHeader icon={FlaskConical} title='Service Selection' className='mb-0' />
        }
        defaultOpen={true}
        {...sectionProps}
        className='bg-neutral-100 dark:bg-neutral-900 rounded-xl border-0'
      >
        <div className='p-0'>
          <Card className='shadow-none border-none bg-background rounded-xl'>
            <CardContent className='p-6'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12'>
                <InfoItem
                  label='Lab Service'
                  value={getDisplayNameFromOptions(
                    labServiceOptions,
                    data.labService ?? ''
                  )}
                />
                <InfoItem
                  label='Estimate Time'
                  value={serviceOption?.testingTime ?? '-'}
                />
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
        </div>
      </CollapsibleSection>
    </div>
  );
}
