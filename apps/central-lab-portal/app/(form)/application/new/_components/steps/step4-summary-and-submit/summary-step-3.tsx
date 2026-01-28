import { Edit2 } from 'lucide-react';

import {
  byPostOptions,
  formatRequiredReportIn,
  getDisplayNameFromOptions,
  paymentOptions,
  testMethodOptions,
  trInformOptions,
} from '@/app/(form)/application/new/_lib/utils';

import { Step3OptionData } from '../step3-option/schema';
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

interface SummaryStep3Props {
  onHandleEdit?: (step: number) => void;
  step3Option: Step3OptionData;
}

export const SummaryStep3 = ({ onHandleEdit, step3Option }: SummaryStep3Props) => {
  return (
    <div className='border border-gray-200 rounded-lg p-8 w-full'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-xl font-semibold text-primary'>Option</h3>
        {onHandleEdit && (
          <button
            type='button'
            onClick={() => onHandleEdit(3)}
            className='flex items-center gap-1 text-sm text-primary hover:text-primary/80'
          >
            <Edit2 className='size-4' />
            Edit
          </button>
        )}
      </div>
      <div className='space-y-10 text-base'>
        {step3Option && (
          <>
            {/* Test Report Delivery */}
            <SummarySection title='Test Report Delivery'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Required Report In'
                  value={step3Option.requiredReportIn}
                  formatter={formatRequiredReportIn}
                />
                <SummaryField
                  label='Report Delivery Method'
                  value={step3Option.trInform}
                  formatter={(value) => getDisplayNameFromOptions(trInformOptions, value)}
                />
                <SummaryField
                  label='Original TR Transfer'
                  value={step3Option.originalTRTransfer ? 'By hand' : 'Other'}
                />
                <SummaryField
                  label='By Post'
                  value={step3Option.byPost}
                  formatter={(value) => getDisplayNameFromOptions(byPostOptions, value)}
                />
                {step3Option.byPost === 'other' && (
                  <SummaryField
                    label='Other Address'
                    value={step3Option.byPostAddress}
                    isOptional
                    colSpan={2}
                  />
                )}
              </div>
            </SummarySection>

            {/* Tax Invoice Information */}
            <SummarySection title='Tax Invoice Information'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField label='Company Name' value={step3Option.taxCompanyName} />
                <SummaryField label='Branch' value={step3Option.branchName} />
                <SummaryField
                  label='Company Address'
                  value={step3Option.taxCompanyAddress}
                  colSpan={2}
                />
                <SummaryField
                  label='Tax ID'
                  value={step3Option.taxIdentificationNumber}
                />
              </div>
            </SummarySection>

            <SummarySection title='Test Options'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Test Method'
                  value={step3Option.testMethod}
                  formatter={(value) =>
                    getDisplayNameFromOptions(testMethodOptions, value)
                  }
                />
                <SummaryField
                  label='Payment'
                  value={step3Option.payment}
                  formatter={(value) => getDisplayNameFromOptions(paymentOptions, value)}
                />
                {step3Option.remark && (
                  <SummaryField
                    label='Remark'
                    value={step3Option.remark}
                    colSpan={2}
                    className='wrap-break-word'
                  />
                )}
              </div>
            </SummarySection>
          </>
        )}
      </div>
    </div>
  );
};
