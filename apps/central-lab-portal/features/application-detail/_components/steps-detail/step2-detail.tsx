import { ClipboardList, Package } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { InfoItem } from '@/features/application-detail/_components/steps-detail/info-item';
import { SectionHeader } from '@/features/application-detail/_components/steps-detail/section-header';
import {
  containerAfterTestedOptions,
  getDisplayNameFromOptions,
  moreInformationOptions,
  objectivesOptions,
  sampleConditionOptions,
  sampleDeliveryMeansOptions,
  temperatureAtSampleReceivedOptions,
} from '@/features/application-submit-form/steps/step4-summary-and-submit/utils';
import { cn } from '@/lib/utils';
import { Step2Sample } from '@/types/application';

interface Step2DetailProps {
  data: Step2Sample;
}

const SampleField = ({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) => {
  return (
    <div className='flex justify-between items-center py-2 border-b border-slate-200/60'>
      <span className='text-sm text-slate-500'>{label}</span>
      <span className={cn('text-sm font-medium text-slate-700', valueClassName)}>
        {value}
      </span>
    </div>
  );
};

export function Step2Detail({ data }: Step2DetailProps) {
  if (!data) return null;

  return (
    <div className='flex flex-col gap-4'>
      {/* Sample Information */}
      <Card className='shadow-none border-slate-200/60 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader icon={Package} title='Sample Information' />
          <div className='grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-12'>
            <div className='flex flex-col gap-1'>
              <span className='text-sm font-semibold text-slate-400 uppercase'>
                Objective
              </span>
              <span className='text-base font-medium text-slate-700'>
                {getDisplayNameFromOptions(objectivesOptions, data.objectives)}
              </span>
              {data.moreInformation && (
                <div className='mt-1 flex flex-col'>
                  <span className='text-sm text-slate-400 italic'>
                    More Info:{' '}
                    {getDisplayNameFromOptions(
                      moreInformationOptions,
                      data.moreInformation
                    )}
                  </span>
                  {data.standardLimitation && (
                    <span className='text-sm text-slate-500 italic mt-0.5'>
                      "{data.standardLimitation}"
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className='space-y-8'>
              <InfoItem
                label='Sample Delivery Means'
                value={getDisplayNameFromOptions(
                  sampleDeliveryMeansOptions,
                  data.sampleDeliveryMeans
                )}
              />
              <InfoItem
                label='After Testing'
                value={getDisplayNameFromOptions(
                  containerAfterTestedOptions,
                  data.containerAfterTested
                )}
              />
            </div>

            <div>
              <InfoItem
                label='Temp. at Sample Received'
                value={getDisplayNameFromOptions(
                  temperatureAtSampleReceivedOptions,
                  data.temperatureAtSampleReceived
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sample List */}
      <Card className='shadow-none border-slate-200/60 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader
            icon={ClipboardList}
            title={`Sample List (${data.sampleList?.length || 0} sample${
              (data.sampleList?.length || 0) !== 1 ? 's' : ''
            })`}
          />
          <div className='space-y-4'>
            {data.sampleList?.map((sample, index) => (
              <div
                key={`${sample.sampleName}-${sample.customerCode}-${index}`}
                className='bg-primary/5 border border-slate-100 rounded-xl p-5'
              >
                <div className='flex items-center gap-2 mb-4'>
                  <div className='size-5 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] font-bold text-white'>
                    {index + 1}
                  </div>
                  <h4 className='font-bold text-slate-700 text-[15px]'>
                    Sample {String(index + 1).padStart(3, '0')}
                  </h4>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8'>
                  <SampleField label='Sample Name' value={sample.sampleName} />
                  <SampleField label='Customer Code' value={sample.customerCode} />
                  <SampleField
                    label='Qty/Container'
                    value={sample.quantityPerContainer.toString()}
                  />
                  <SampleField label='Container Unit' value={sample.containerUnit} />
                  <SampleField
                    label='Total Containers'
                    value={sample.totalContainer.toString()}
                  />
                  <SampleField
                    label='Condition'
                    valueClassName={cn(
                      sample.sampleCondition === 'normal'
                        ? 'text-emerald-500'
                        : 'text-amber-500'
                    )}
                    value={getDisplayNameFromOptions(
                      sampleConditionOptions,
                      sample.sampleCondition
                    )}
                  />
                </div>

                <div className='mt-6'>
                  <SampleField
                    label='Test Items'
                    value={sample.testItem}
                    valueClassName='text-slate-600 px-4 py-2 bg-white border border-slate-200 rounded-xl'
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
