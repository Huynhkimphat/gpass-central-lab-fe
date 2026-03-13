import { FlaskConical } from 'lucide-react';

import { Step1ServiceSelection } from '@/app/(form)/application/new/_lib/type';
import {
  centralLabBranchOptions,
  getDisplayNameFromOptions,
  getSubPlanDisplayNames,
  labServiceOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { useTranslation } from '@/providers/locale-context';
import { formatNumber } from '@/utils/number';

import { InfoItem } from './info-item';
import { SectionHeader } from './section-header';

interface Step1Props {
  data: Step1ServiceSelection;
}

export function Step1({ data }: Step1Props) {
  const { t } = useTranslation();
  if (!data) return null;

  const serviceOption = labServiceOptions.find((opt) => opt.value === data.labService);
  const subPlanNames = getSubPlanDisplayNames(data.labService ?? '', data.subPlans ?? []);
  const totalPrice =
    data.serviceTotalPrice != null ? formatNumber(data.serviceTotalPrice) : null;

  return (
    <div className='pt-6 border-t first:border-t-0 first:pt-0'>
      <SectionHeader
        icon={FlaskConical}
        title={t('features.sample_receive.details.service_selection')}
        iconClassName='bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
      />
      <div className='grid grid-cols-1 gap-y-4 gap-x-6'>
        <InfoItem
          label={t('features.sample_receive.details.lab_service')}
          value={getDisplayNameFromOptions(labServiceOptions, data.labService ?? '')}
        />
        <div className='grid grid-cols-2 gap-4'>
          <InfoItem label={t('features.sample_receive.details.estimate_time')} value={serviceOption?.testingTime ?? '-'} />
          <InfoItem
            label={t('features.sample_receive.details.central_lab_branch')}
            value={getDisplayNameFromOptions(
              centralLabBranchOptions,
              data.centralLabBranch ?? ''
            )}
          />
        </div>
        <InfoItem label={t('features.sample_receive.details.selected_sub_plans')} value={subPlanNames} />
        <InfoItem label={t('features.sample_receive.details.sample_name')} value={data.sampleName ?? '-'} />
        <div className='grid grid-cols-2 gap-4'>
          <InfoItem
            label={t('features.sample_receive.details.quantity')}
            value={data.sampleQuantity != null ? String(data.sampleQuantity) : '-'}
          />
          <InfoItem label={t('features.sample_receive.details.gap_number')} value={data.gapNumber ?? '-'} />
        </div>
        <InfoItem
          label={t('features.sample_receive.details.total_estimate_cost')}
          value={totalPrice != null ? `฿${totalPrice}` : '-'}
        />
      </div>
    </div>
  );
}
