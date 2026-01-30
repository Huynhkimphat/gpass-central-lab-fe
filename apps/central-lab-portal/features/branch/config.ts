import { CentralLabBranch } from '@/types/central-lab-form';

import { BranchOption, BranchValue } from './type';

export const BRANCH_OVERVIEW_CACHE_TAG = 'branch-overview';
export const BRANCH_DATA_CACHE_TAG = 'branch-data';

export const BRANCH_OPTIONS: BranchOption[] = [
  { value: 'all', label: 'All Branches', labelTh: 'ทุกสาขา' },
  { value: CentralLabBranch.BANGKOK, label: 'Bangkok', labelTh: 'กรุงเทพฯ' },
  { value: CentralLabBranch.CHIANG_MAI, label: 'Chiang Mai', labelTh: 'เชียงใหม่' },
  { value: CentralLabBranch.KHON_KAEN, label: 'Khon Kaen', labelTh: 'ขอนแก่น' },
  { value: CentralLabBranch.SONGKHLA, label: 'Songkhla', labelTh: 'สงขลา' },
  { value: CentralLabBranch.CHACHOENGSAO, label: 'Chachoengsao', labelTh: 'ฉะเชิงเทรา' },
  { value: CentralLabBranch.SAMUT_SAKHON, label: 'Samut Sakhon', labelTh: 'สมุทรสาคร' },
];

export function getBranchLabel(branch: BranchValue, locale: string = 'en'): string {
  const option = BRANCH_OPTIONS.find((opt) => opt.value === branch);
  if (!option) return branch;
  return locale === 'th' && option.labelTh ? option.labelTh : option.label;
}

export function getBranchOptions(locale: string = 'en'): { value: BranchValue; label: string }[] {
  return BRANCH_OPTIONS.map((opt) => ({
    value: opt.value,
    label: locale === 'th' && opt.labelTh ? opt.labelTh : opt.label,
  }));
}
