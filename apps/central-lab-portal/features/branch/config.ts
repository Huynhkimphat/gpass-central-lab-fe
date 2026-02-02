import { CentralLabBranch } from '@/types/central-lab-form';

import { BranchLocation, BranchOption, BranchValue } from './type';

export const BRANCH_OVERVIEW_CACHE_TAG = 'branch-overview';
export const BRANCH_DATA_CACHE_TAG = 'branch-data';
export const BRANCH_METRICS_CACHE_TAG = 'branch-metrics';
export const BRANCH_FILTERS_CACHE_TAG = 'branch-filters';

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

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    branch: CentralLabBranch.BANGKOK,
    lat: 13.7563,
    lng: 100.5018,
    address: 'Bangkok Central Lab, Chatuchak, Bangkok 10900',
    addressTh: 'ห้องปฏิบัติการกลาง กรุงเทพฯ, จตุจักร, กรุงเทพฯ 10900',
  },
  {
    branch: CentralLabBranch.CHIANG_MAI,
    lat: 18.7883,
    lng: 98.9853,
    address: 'Chiang Mai Central Lab, Mueang Chiang Mai District, Chiang Mai 50200',
    addressTh: 'ห้องปฏิบัติการกลาง เชียงใหม่, เมืองเชียงใหม่, เชียงใหม่ 50200',
  },
  {
    branch: CentralLabBranch.KHON_KAEN,
    lat: 16.4322,
    lng: 102.8236,
    address: 'Khon Kaen Central Lab, Mueang Khon Kaen District, Khon Kaen 40000',
    addressTh: 'ห้องปฏิบัติการกลาง ขอนแก่น, เมืองขอนแก่น, ขอนแก่น 40000',
  },
  {
    branch: CentralLabBranch.SONGKHLA,
    lat: 7.1756,
    lng: 100.6144,
    address: 'Songkhla Central Lab, Mueang Songkhla District, Songkhla 90000',
    addressTh: 'ห้องปฏิบัติการกลาง สงขลา, เมืองสงขลา, สงขลา 90000',
  },
  {
    branch: CentralLabBranch.CHACHOENGSAO,
    lat: 13.6904,
    lng: 101.0779,
    address: 'Chachoengsao Central Lab, Mueang Chachoengsao District, Chachoengsao 24000',
    addressTh: 'ห้องปฏิบัติการกลาง ฉะเชิงเทรา, เมืองฉะเชิงเทรา, ฉะเชิงเทรา 24000',
  },
  {
    branch: CentralLabBranch.SAMUT_SAKHON,
    lat: 13.5475,
    lng: 100.2744,
    address: 'Samut Sakhon Central Lab, Mueang Samut Sakhon District, Samut Sakhon 74000',
    addressTh: 'ห้องปฏิบัติการกลาง สมุทรสาคร, เมืองสมุทรสาคร, สมุทรสาคร 74000',
  },
];

export function getBranchLocation(branch: CentralLabBranch): BranchLocation | undefined {
  return BRANCH_LOCATIONS.find((loc) => loc.branch === branch);
}
