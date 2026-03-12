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
import { MoreInformation, TestReportTransfer } from '@/types/central-lab-form';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step3Props {
  data: Step3Sample;
}

export function Step3({ data }: Step3Props) {
  if (!data) return null;

  return (
    <div className='space-y-8 pt-6 border-t'>
      {/* Sample Information */}
      <div>
        <SectionHeader
          icon={Package}
          title='Sample Information'
          iconClassName='bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
        />
        <div className='grid grid-cols-1 gap-y-4'>
          <InfoItem
            label='Objective'
            value={
              <>
                <p>{getDisplayNameFromOptions(objectivesOptions, data.objectives)}</p>
                {data.moreInformation && data.moreInformation.length > 0 && (
                  <p className='text-xs italic mt-1 text-muted-foreground'>
                    More Info:{' '}
                    {getDisplayNameFromOptions(moreInformationOptions, data.moreInformation)}
                    {data.moreInformation.includes(MoreInformation.SHOW_STANDARD_LIMITATION) &&
                      data.standardLimitation && (
                        <span>: "{data.standardLimitation}"</span>
                      )}
                  </p>
                )}
              </>
            }
          />
          <div className='grid grid-cols-2 gap-4'>
            <InfoItem
              label='Delivery Means'
              value={getDisplayNameFromOptions(
                sampleDeliveryMeansOptions,
                data.sampleDeliveryMeans
              )}
            />
            <InfoItem
              label='Temp. Received'
              value={getDisplayNameFromOptions(
                temperatureAtSampleReceivedOptions,
                data.temperatureAtSampleReceived
              )}
            />
          </div>
          <InfoItem
            label='After Testing'
            value={getDisplayNameFromOptions(
              containerAfterTestedOptions,
              data.containerAfterTested
            )}
          />
        </div>
      </div>

      {/* Test Report Delivery */}
      <div>
        <SectionHeader
          icon={Truck}
          title='Test Report Delivery'
          iconClassName='bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
        />
        <div className='grid grid-cols-1 gap-y-4'>
          <div className='grid grid-cols-2 gap-4'>
            <InfoItem label='Language' value={formatRequiredReportIn(data.requiredReportIn)} />
            <InfoItem
              label='Method'
              value={`${getDisplayNameFromOptions(trInformOptions, data.trInform)} Delivery`}
            />
          </div>
          <InfoItem
            label='Transfer'
            value={getDisplayNameFromOptions(testReportTransferOptions, data.testReportTransfer)}
          />
          {data.testReportTransfer === TestReportTransfer.OTHER && (
            <InfoItem label='Postal Address' value={data.byPostAddress} />
          )}
        </div>
      </div>

      {/* Test Options & Remarks */}
      <div>
        <SectionHeader
          icon={Settings2}
          title='Options & Remarks'
          iconClassName='bg-slate-50 text-slate-600 dark:bg-slate-900/20 dark:text-slate-400'
        />
        <div className='grid grid-cols-1 gap-y-4'>
          <div className='grid grid-cols-2 gap-4'>
            <InfoItem
              label='Test Method'
              value={getDisplayNameFromOptions(testMethodOptions, data?.testMethod)}
            />
            <InfoItem
              label='Payment'
              value={getDisplayNameFromOptions(paymentOptions, data?.payment)}
            />
          </div>
          <div className='flex flex-col gap-1'>
            <span className='text-[10px] font-bold uppercase tracking-wider text-muted-foreground'>
              Remarks
            </span>
            <div className='mt-1 px-3 py-2 bg-muted/50 border border-dashed rounded-lg'>
              <span className='text-sm italic font-medium'>
                {data?.remark ? `"${data.remark}"` : '-'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
