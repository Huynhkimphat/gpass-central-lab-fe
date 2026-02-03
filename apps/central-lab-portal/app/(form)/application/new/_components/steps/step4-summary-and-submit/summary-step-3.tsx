import { Edit2 } from 'lucide-react';

import {
  containerAfterTestedOptions,
  formatRequiredReportIn,
  getDisplayNameFromOptions,
  moreInformationOptions,
  objectivesOptions,
  paymentOptions,
  sampleConditionOptions,
  sampleDeliveryMeansOptions,
  temperatureAtSampleReceivedOptions,
  testMethodOptions,
  testReportTransferOptions,
  trInformOptions,
} from '@/app/(form)/application/new/_lib/utils';

import { Step3SampleData } from '../step3-sample/schema';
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
  step3Sample: Step3SampleData;
}

export const SummaryStep3 = ({ onHandleEdit, step3Sample }: SummaryStep3Props) => {
  return (
    <div className='border border-gray-200 rounded-lg p-8 w-full'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-xl font-semibold text-primary'>Sample and Options</h3>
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
        {step3Sample && (
          <>
            {/* Objective */}
            <SummarySection title='Objective'>
              <SummaryField
                label='Selected Objective'
                value={step3Sample.objectives}
                formatter={(value) => getDisplayNameFromOptions(objectivesOptions, value)}
              />
              {step3Sample.objectives?.includes('other') && (
                <SummaryField
                  label='Other Objective'
                  value={step3Sample.objectivesOther}
                  isOptional
                  className='mt-2'
                />
              )}
            </SummarySection>

            {/* More Information */}
            {step3Sample.moreInformation && step3Sample.moreInformation.length > 0 && (
              <SummarySection title='More Information'>
                <SummaryField
                  label='Selected Option'
                  value={step3Sample.moreInformation}
                  formatter={(value) =>
                    getDisplayNameFromOptions(moreInformationOptions, value)
                  }
                />
                {step3Sample.moreInformation?.includes('show-standard-limitation') && (
                  <SummaryField
                    label='Standard Limitation'
                    value={step3Sample.standardLimitation}
                    isOptional
                    className='mt-2'
                  />
                )}
              </SummarySection>
            )}

            {/* Container After Tested */}
            <SummarySection title='Container After Tested'>
              <SummaryField
                label='Selected Option'
                value={step3Sample.containerAfterTested}
                formatter={(value) =>
                  getDisplayNameFromOptions(containerAfterTestedOptions, value)
                }
              />
            </SummarySection>

            {/* Temperature at Sample Received */}
            <SummarySection title='Temperature at Sample Received'>
              <SummaryField
                label='Temperature'
                value={step3Sample.temperatureAtSampleReceived}
                formatter={(value) =>
                  getDisplayNameFromOptions(temperatureAtSampleReceivedOptions, value)
                }
              />
            </SummarySection>

            {/* Sample Delivery Means */}
            <SummarySection title='Sample Delivery Means'>
              <SummaryField
                label='Delivery Method'
                value={step3Sample.sampleDeliveryMeans}
                formatter={(value) =>
                  getDisplayNameFromOptions(sampleDeliveryMeansOptions, value)
                }
              />
              {step3Sample.sampleDeliveryMeans === 'other' && (
                <SummaryField
                  label='Other Method'
                  value={step3Sample.sampleDeliveryMeansOther}
                  isOptional
                  className='mt-2'
                />
              )}
            </SummarySection>

            {/* Test Report Delivery */}
            <SummarySection title='Test Report Delivery'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Required Report In'
                  value={step3Sample.requiredReportIn}
                  formatter={formatRequiredReportIn}
                />
                <SummaryField
                  label='Report Delivery Method'
                  value={step3Sample.trInform}
                  formatter={(value) => getDisplayNameFromOptions(trInformOptions, value)}
                />
                <SummaryField
                  label='Test Report Transfer'
                  value={step3Sample.testReportTransfer}
                  formatter={(value) =>
                    getDisplayNameFromOptions(testReportTransferOptions, value)
                  }
                />
                {step3Sample.testReportTransfer === 'other' && (
                  <SummaryField
                    label='Other Address'
                    value={step3Sample.byPostAddress}
                    isOptional
                    colSpan={2}
                  />
                )}
              </div>
            </SummarySection>

            {/* Test Options (Moved from Step 3) */}
            <SummarySection title='Test Options'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Test Method'
                  value={step3Sample.testMethod}
                  formatter={(value) =>
                    getDisplayNameFromOptions(testMethodOptions, value)
                  }
                />
                <SummaryField
                  label='Payment'
                  value={step3Sample.payment}
                  formatter={(value) => getDisplayNameFromOptions(paymentOptions, value)}
                />
                {step3Sample.remark && (
                  <SummaryField
                    label='Note'
                    value={step3Sample.remark}
                    colSpan={2}
                    className='wrap-break-word'
                  />
                )}
              </div>
            </SummarySection>

            {/* Sample List */}
            <SummarySection
              title={`Sample List (${step3Sample.sampleList?.length || 0} sample${
                (step3Sample.sampleList?.length || 0) !== 1 ? 's' : ''
              })`}
              className='hidden space-y-4'
            >
              {step3Sample.sampleList?.map((sample, index) => (
                <div
                  key={`${sample.sampleName}-${sample.customerCode}-${index}`}
                  className='border border-gray-100 rounded-lg p-3 bg-gray-50 not-first:mt-4'
                >
                  <h5 className='font-medium text-gray-800 mb-2'>Sample {index + 1}</h5>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-2 text-sm'>
                    <SummaryField label='Sample Name' value={sample.sampleName} />
                    <SummaryField label='Customer Code' value={sample.customerCode} />
                    <SummaryField
                      label='Qty/Container'
                      value={sample.quantityPerContainer}
                    />
                    <SummaryField label='Container Unit' value={sample.containerUnit} />
                    <SummaryField
                      label='Total Containers'
                      value={sample.totalContainer}
                    />
                    <SummaryField
                      label='Condition'
                      value={sample.sampleCondition}
                      formatter={(value) =>
                        getDisplayNameFromOptions(sampleConditionOptions, value)
                      }
                    />
                    <SummaryField
                      label='Test Items'
                      value={sample.testItem}
                      colSpan={2}
                    />
                  </div>
                </div>
              ))}
            </SummarySection>
          </>
        )}
      </div>
    </div>
  );
};
