import { Edit2 } from 'lucide-react';

import {
  centralLabBranchOptions,
  getDisplayNameFromOptions,
  getSubPlanDisplayNames,
  labServiceOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { formatNumber } from '@/utils/number';

import { Step1LabTestInformationData } from '../step1-lab-test-information/schema';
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
  step1LabTestInformation: Step1LabTestInformationData;
}

export const SummaryStep1 = ({
  onHandleEdit,
  step1LabTestInformation,
}: SummaryStep1Props) => {
  return (
    <div className='border border-gray-200 rounded-lg p-8 w-full'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-xl font-semibold text-primary'>Lab Test Information</h3>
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
        {step1LabTestInformation && (
          <>
            {/* Service Selection */}
            <SummarySection title='Service'>
              <SummaryField
                label='Selected Service'
                value={step1LabTestInformation.labService}
                formatter={(value) => getDisplayNameFromOptions(labServiceOptions, value)}
              />
              <SummaryField
                label='Estimate Time'
                value={
                  labServiceOptions.find(
                    (opt) => opt.value === step1LabTestInformation.labService
                  )?.testingTime ?? '-'
                }
              />
              <SummaryField
                label='Selected Sub-plans'
                value={getSubPlanDisplayNames(
                  step1LabTestInformation.labService,
                  step1LabTestInformation.subPlans ?? []
                )}
              />
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2 mt-2'>
                <SummaryField
                  label='Sample Name'
                  value={step1LabTestInformation.sampleName}
                />
                <SummaryField
                  label='Quantity (KG)'
                  value={step1LabTestInformation.sampleQuantity}
                />
                <SummaryField
                  label='GAP Number'
                  value={step1LabTestInformation.gapNumber}
                  isOptional
                />
                <SummaryField
                  label='Total Estimate Cost'
                  value={
                    step1LabTestInformation.serviceTotalPrice != null
                      ? `฿${formatNumber(step1LabTestInformation.serviceTotalPrice)}`
                      : undefined
                  }
                />
              </div>
            </SummarySection>

            {/* Central Lab Selection */}
            <SummarySection title='Central Lab'>
              <SummaryField
                label='Selected Branch'
                value={step1LabTestInformation.centralLabBranch}
                formatter={(value) =>
                  getDisplayNameFromOptions(centralLabBranchOptions, value)
                }
              />
            </SummarySection>

            {/* Company Information */}
            <SummarySection title='Company Information'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Company Name (Thai)'
                  value={step1LabTestInformation.companyNameTh}
                />
                <SummaryField
                  label='Company Name (English)'
                  value={step1LabTestInformation.companyNameEn}
                  isOptional
                />
                <SummaryField
                  label='Company Address (Thai)'
                  value={step1LabTestInformation.companyAddressTh}
                  colSpan={2}
                />
                <SummaryField
                  label='Company Address (English)'
                  value={step1LabTestInformation.companyAddressEn}
                  isOptional
                  colSpan={2}
                />
              </div>
            </SummarySection>

            {/* Contact Person */}
            <SummarySection title='Contact Person'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Name'
                  value={step1LabTestInformation.contactPersonName}
                />
                <SummaryField
                  label='Position'
                  value={step1LabTestInformation.contactPersonPotision}
                  isOptional
                />
                <SummaryField
                  label='Tel'
                  value={step1LabTestInformation.contactPersonTel}
                />
                <SummaryField
                  label='Mobile'
                  value={step1LabTestInformation.contactPersonMobile}
                  isOptional
                />
                <SummaryField
                  label='Fax'
                  value={step1LabTestInformation.contactPersonFax}
                  isOptional
                />
                <SummaryField
                  label='LINE ID'
                  value={step1LabTestInformation.contactPersonLineId}
                  isOptional
                />
                <SummaryField
                  label='Email'
                  value={step1LabTestInformation.contactPersonEmail}
                  isOptional
                  colSpan={2}
                />
              </div>
            </SummarySection>
          </>
        )}
      </div>
    </div>
  );
};
