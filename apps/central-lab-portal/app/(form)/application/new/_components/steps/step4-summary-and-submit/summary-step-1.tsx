import { Edit2 } from 'lucide-react';

import {
  centralLabBranchOptions,
  getDisplayNameFromOptions,
  getSubPlanDisplayNames,
  labServiceOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { formatNumber } from '@/utils/number';

import { Step1ServiceSelectionData } from '../step1-service-selection/schema';
import { SummaryField } from './summary-field';

interface SummarySectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const SummarySection = ({ title, children, className = '' }: SummarySectionProps) => (
  <div className={className}>
    <h4 className='text-lg font-medium text-gray-900 mb-2'>{title}</h4>
    <div>{children}</div>
  </div>
);

interface SummaryStep1Props {
  onHandleEdit?: (step: number) => void;
  step1ServiceSelection: Step1ServiceSelectionData;
}

export const SummaryStep1 = ({
  onHandleEdit,
  step1ServiceSelection,
}: SummaryStep1Props) => {
  return (
    <div className='border border-gray-200 rounded-lg p-8 w-full'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-xl font-semibold text-primary'>Service Selection</h3>
        {onHandleEdit && (
          <button
            type='button'
            onClick={() => onHandleEdit(1)}
            className='flex items-center gap-1 text-sm text-primary hover:text-primary/80'
          >
            <Edit2 className='size-4' />
            Edit
          </button>
        )}
      </div>
      <div className='space-y-10 text-base'>
        {step1ServiceSelection && (
          <>
            {/* Service Selection */}
            <SummarySection title='Service'>
              <SummaryField
                label='Selected Service'
                value={step1ServiceSelection.labService}
                formatter={(value) => getDisplayNameFromOptions(labServiceOptions, value)}
              />
              <SummaryField
                label='Estimate Time'
                value={
                  labServiceOptions.find(
                    (opt) => opt.value === step1ServiceSelection.labService
                  )?.testingTime ?? '-'
                }
              />
              <SummaryField
                label='Selected Sub-plans'
                value={getSubPlanDisplayNames(
                  step1ServiceSelection.labService,
                  step1ServiceSelection.subPlans ?? []
                )}
              />
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2 mt-2'>
                <SummaryField
                  label='Sample Name'
                  value={step1ServiceSelection.sampleName}
                />
                <SummaryField
                  label='Quantity (KG)'
                  value={step1ServiceSelection.sampleQuantity}
                />
                <SummaryField
                  label='GAP Number'
                  value={step1ServiceSelection.gapNumber}
                  isOptional
                />
                <SummaryField
                  label='Total Estimate Cost'
                  value={
                    step1ServiceSelection.serviceTotalPrice != null
                      ? `฿${formatNumber(step1ServiceSelection.serviceTotalPrice)}`
                      : undefined
                  }
                />
              </div>
            </SummarySection>

            {/* Central Lab Selection */}
            <SummarySection title='Central Lab'>
              <SummaryField
                label='Selected Branch'
                value={step1ServiceSelection.centralLabBranch}
                formatter={(value) =>
                  getDisplayNameFromOptions(centralLabBranchOptions, value)
                }
              />
            </SummarySection>
          </>
        )}
      </div>
    </div>
  );
};
