import { Package, Settings2, Truck } from 'lucide-react';

import { Step3Sample } from '@/app/(form)/application/new/_lib/type';
import {
  containerAfterTestedOptions,
  formatRequiredReportIn,
  getDisplayNameFromOptions,
  moreInformationOptions,
  objectivesOptions,
  paymentOptions,
  sampleDeliveryMeansOptions,
  temperatureAtSampleReceivedOptions,
  testMethodOptions,
  testReportTransferOptions,
  trInformOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import { cn } from '@/lib/utils';
import { MoreInformation, TestReportTransfer } from '@/types/central-lab-form';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

export interface Step3SectionProps {
  sample: { open: boolean; onOpenChange: (open: boolean) => void };
  delivery: { open: boolean; onOpenChange: (open: boolean) => void };
  options: { open: boolean; onOpenChange: (open: boolean) => void };
}

interface Step3Props {
  data: Step3Sample;
  sectionProps?: Step3SectionProps;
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

export function Step3({ data, sectionProps }: Step3Props) {
  if (!data) return null;

  return (
    <div className='flex flex-col gap-4'>
      {/* Sample Information */}
      <CollapsibleSection
        title={
          <SectionHeader icon={Package} title='Sample Information' className='mb-0' />
        }
        defaultOpen={true}
        {...sectionProps?.sample}
        className='bg-neutral-100 dark:bg-neutral-900 rounded-xl border-0'
      >
        <div className='p-0'>
          <Card className='shadow-none border-none bg-background rounded-xl'>
            <CardContent className='p-6'>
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
        </div>
      </CollapsibleSection>

      {/* Test Report Delivery */}
      <CollapsibleSection
        title={
          <SectionHeader icon={Truck} title='Test Report Delivery' className='mb-0' />
        }
        defaultOpen={true}
        {...sectionProps?.delivery}
        className='bg-neutral-100 dark:bg-neutral-900 rounded-xl border-0'
      >
        <div className='p-0'>
          <Card className='col-span-1 shadow-none border-none bg-background rounded-xl'>
            <CardContent className='p-6'>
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
                        {getDisplayNameFromOptions(trInformOptions, data.trInform)}{' '}
                        Delivery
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
        </div>
      </CollapsibleSection>

      {/* Test Options & Remarks */}
      <CollapsibleSection
        title={
          <SectionHeader
            icon={Settings2}
            title='Test Options & Remarks'
            className='mb-0'
          />
        }
        defaultOpen={true}
        {...sectionProps?.options}
        className='bg-neutral-100 dark:bg-neutral-900 rounded-xl border-0'
      >
        <div className='p-0'>
          <Card className='col-span-1 shadow-none border-none bg-background rounded-xl'>
            <CardContent className='p-6'>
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
        </div>
      </CollapsibleSection>
    </div>
  );
}
