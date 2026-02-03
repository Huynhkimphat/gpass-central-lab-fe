import { ClipboardList, Package, Settings2, Truck } from 'lucide-react';

import { Step3Sample } from '@/app/(form)/application/new/_lib/type';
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
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { MoreInformation, TestReportTransfer } from '@/types/central-lab-form';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step3Props {
  data: Step3Sample;
}

const SampleCardField = ({
  label,
  value,
  className,
}: {
  label: string;
  value: string | number;
  className?: string;
}) => (
  <div className={cn('flex flex-col gap-1', className)}>
    <span className='text-sm text-slate-400 font-medium'>{label}</span>
    <span className='text-base font-semibold text-slate-700 wrap-break-word'>
      {value || '-'}
    </span>
  </div>
);

export function Step3({ data }: Step3Props) {
  if (!data) return null;

  return (
    <div className='flex flex-col gap-4'>
      {/* Sample Information */}
      <Card className='shadow-none border-slate-200 bg-white rounded-xl'>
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
              {data.moreInformation && data.moreInformation.length > 0 && (
                <div className='mt-1 flex flex-col'>
                  <span className='text-sm text-slate-400 italic'>
                    {`More Info:
                    ${getDisplayNameFromOptions(
                      moreInformationOptions,
                      data.moreInformation
                    )}`}
                  </span>
                  {data.moreInformation.includes(
                    MoreInformation.SHOW_STANDARD_LIMITATION
                  ) &&
                    data.standardLimitation && (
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

      {/* Test Report Delivery */}
      <Card className='shadow-none border-slate-200 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader icon={Truck} title='Test Report Delivery' />
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-12'>
            <InfoItem
              label='Language'
              value={formatRequiredReportIn(data.requiredReportIn)}
            />
            <InfoItem
              label='Method'
              value={
                <div className='flex items-center gap-2'>
                  <div className='size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' />
                  <span>
                    {getDisplayNameFromOptions(trInformOptions, data.trInform)} Delivery
                  </span>
                </div>
              }
            />
            <InfoItem
              label='Test Report Transfer'
              value={getDisplayNameFromOptions(
                testReportTransferOptions,
                data.testReportTransfer
              )}
            />
            {data.testReportTransfer === TestReportTransfer.OTHER && (
              <InfoItem label='Postal Address' value={data.byPostAddress} />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Test Options & Remarks */}
      <Card className='shadow-none border-slate-200 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader icon={Settings2} title='Test Options & Remarks' />
          <div className='grid grid-cols-1 md:grid-cols-12 gap-6 items-start'>
            <div className='md:col-span-3'>
              <InfoItem
                label='Test Method'
                value={getDisplayNameFromOptions(testMethodOptions, data?.testMethod)}
              />
            </div>
            <div className='md:col-span-3'>
              <InfoItem
                label='Payment'
                value={getDisplayNameFromOptions(paymentOptions, data?.payment)}
              />
            </div>
            <div className='md:col-span-6'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm font-semibold text-slate-400 uppercase'>
                  Remarks
                </span>
                <div className='mt-1 px-4 py-3 bg-primary/5 border border-slate-100 rounded-xl min-h-[48px] flex items-center'>
                  <span className='text-base text-slate-600 italic font-medium'>
                    {data?.remark ? `"${data.remark}"` : '-'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sample List */}
      <Card className='hidden shadow-none border-slate-200 bg-white rounded-xl'>
        <CardContent className='p-6'>
          <SectionHeader
            icon={ClipboardList}
            title={`Sample List (${data.sampleList?.length || 0} sample${
              (data.sampleList?.length || 0) !== 1 ? 's' : ''
            })`}
          />
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'>
            {data.sampleList?.map((sample, index) => (
              <Card
                key={`${sample.sampleName}-${sample.customerCode}-${index}`}
                className='shadow-none border-slate-200 bg-white rounded-2xl overflow-hidden'
              >
                <CardContent className='px-6 flex flex-col gap-6'>
                  {/* Header */}
                  <div className='flex justify-between items-center gap-4'>
                    <h4 className='font-bold text-slate-800 text-lg'>
                      Sample {String(index + 1).padStart(3, '0')}
                    </h4>
                    <Badge
                      className={cn(
                        'rounded-full px-4 py-1 text-xs font-semibold h-auto border-none',
                        sample.sampleCondition === 'normal'
                          ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                          : 'bg-amber-500 text-white hover:bg-amber-600'
                      )}
                    >
                      {getDisplayNameFromOptions(
                        sampleConditionOptions,
                        sample.sampleCondition
                      )}
                    </Badge>
                  </div>

                  {/* Divider */}
                  <div className='h-px bg-slate-100' />

                  {/* Fields Grid */}
                  <div className='grid grid-cols-2 gap-x-6 gap-y-6'>
                    <SampleCardField label='Sample Name' value={sample.sampleName} />
                    <SampleCardField
                      label='Qty/Container'
                      value={sample.quantityPerContainer}
                    />
                    <SampleCardField label='Customer Code' value={sample.customerCode} />
                    <SampleCardField
                      label='Total Containers'
                      value={sample.totalContainer}
                    />
                    <SampleCardField
                      label='Container Unit'
                      value={sample.containerUnit}
                    />
                    <SampleCardField label='Test Items' value={sample.testItem} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
