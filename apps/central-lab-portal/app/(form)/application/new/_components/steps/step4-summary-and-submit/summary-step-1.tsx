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
import { SummarySection } from './summary-section';

interface SummaryStep1Props {
  onHandleEdit?: (step: number) => void;
  step1ServiceSelection: Step1ServiceSelectionData;
}

export const SummaryStep1 = ({
  onHandleEdit,
  step1ServiceSelection,
}: SummaryStep1Props) => {
  if (!step1ServiceSelection) return null;

  const selectedService = labServiceOptions.find(
    (opt) => opt.value === step1ServiceSelection.labService
  );

  return (
    <div className='border rounded-xl p-4 w-full'>
      <div className='flex items-center justify-between mb-3'>
        <h3 className='text-sm font-semibold text-primary'>Step 1 - Select Service</h3>
        {onHandleEdit && (
          <button
            type='button'
            onClick={() => onHandleEdit(1)}
            className='flex items-center gap-1 text-sm text-primary hover:text-primary/80'
          >
            <Edit2 className='size-3.5' />
            Edit
          </button>
        )}
      </div>
      <div className='space-y-3 text-sm'>
        {/* Central Lab */}
        <SummarySection title='Central Lab'>
          <SummaryField
            label='Selected Branch'
            value={step1ServiceSelection.centralLabBranch}
            formatter={(value) =>
              getDisplayNameFromOptions(centralLabBranchOptions, value)
            }
          />
        </SummarySection>

        {/* Service Details */}
        <SummarySection title='Service'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
            <SummaryField
              label='Selected Service'
              value={step1ServiceSelection.labService}
              formatter={(value) => getDisplayNameFromOptions(labServiceOptions, value)}
            />
            <SummaryField
              label='Estimate Time'
              value={selectedService?.testingTime ?? '-'}
            />
            <SummaryField
              label='Selected Packages'
              value={getSubPlanDisplayNames(
                step1ServiceSelection.labService,
                step1ServiceSelection.subPlans ?? []
              )}
              colSpan={2}
            />
          </div>
        </SummarySection>

        {/* Sample Info */}
        <SummarySection title='Sample'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
            <SummaryField label='Sample Name' value={step1ServiceSelection.sampleName} />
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
      </div>
    </div>
  );
};
