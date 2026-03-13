import { EMPTY_VALUE } from '@/lib/constants';
import {
  ByPostOption,
  CentralLabBranch,
  ContainerAfterTested,
  DeliveryMeans,
  LabService,
  MoreInformation,
  Objective,
  PaymentMethod,
  ReportLanguage,
  SampleCondition,
  SampleTemperature,
  ServiceInfo,
  TRInformChannel,
  TestMethod,
  TestReportTransfer,
} from '@/types/central-lab-form';

import { dummySubPlans } from './dummy-data';

export const REQUIRED_MESSAGE = 'This field is required';

export const labServiceOptions: ServiceInfo[] = [
  {
    value: LabService.DURIAN_CHECK,
    label: 'Durian check',
    description: 'Comprehensive testing for China export standards.',
    testingTime: '7-10 Days',
    price: 3500,
    selectionType: 'multi',
    subPlans: [
      {
        id: 'basic-yellow-2',
        name: 'Basic yellow 2',
        price: 3000,
        unit: 'kg',
        sampleQuantity: 5,
      },
      { id: 'cadmium', name: 'Cadmium', price: 500, unit: 'kg', sampleQuantity: 5 },
    ],
  },
  {
    value: LabService.CADMIUM,
    label: 'Cadmium',
    description: 'Specific cadmium level testing for various samples.',
    testingTime: '5 Days',
    price: 500,
    selectionType: 'single',
    subPlans: [
      { id: 'water', name: 'Water', price: 500, unit: 'ml', sampleQuantity: 500 },
      { id: 'soil', name: 'Soil', price: 500, unit: 'kg', sampleQuantity: 1 },
      { id: 'leaves', name: 'Leaves', price: 500, unit: 'g', sampleQuantity: 500 },
      { id: 'flowers', name: 'Flowers', price: 500, unit: 'g', sampleQuantity: 500 },
      {
        id: 'fertilizer',
        name: 'Fertilizer',
        price: 500,
        unit: 'g',
        sampleQuantity: '200-500',
      },
      { id: 'fruit', name: 'Fruit', price: 500, unit: 'kg', sampleQuantity: 5 },
    ],
  },
  {
    value: LabService.GENERAL_FRUITS,
    label: 'General fruits',
    description: 'Quality and safety testing for various fruit types.',
    testingTime: '3-5 Days',
    price: 0,
    selectionType: 'single',
    subPlans: dummySubPlans,
  },
];

export const centralLabBranchOptions = [
  {
    value: CentralLabBranch.BANGKOK,
    label: 'Bangkok Branch',
    address: '30 Bang Khun Thian-Chan Thakhe Rd, Tha Phrae, Mueang Bangkok 10150',
  },
  {
    value: CentralLabBranch.CHIANG_MAI,
    label: 'Chiang Mai Branch',
    address: '123 Huay Kaew Rd, Suthep, Mueang Chiang Mai 50200',
  },
  {
    value: CentralLabBranch.KHON_KAEN,
    label: 'Khon Kaen Branch',
    address: '456 Mittraphap Rd, Nai Mueang, Mueang Khon Kaen 40000',
  },
  {
    value: CentralLabBranch.SONGKHLA,
    label: 'Songkhla Branch',
    address: '789 Kanjanavanit Rd, Kho Hong, Hat Yai, Songkhla 90110',
  },
  {
    value: CentralLabBranch.CHACHOENGSAO,
    label: 'Chachoengsao Branch',
    address: '321 Sukhumvit Rd, Na Mueang, Mueang Chachoengsao 24000',
  },
  {
    value: CentralLabBranch.SAMUT_SAKHON,
    label: 'Samut Sakhon Branch',
    address: '654 Rama 2 Rd, Mahachai, Mueang Samut Sakhon 74000',
  },
];

export const getCentralLabBranchByCode = (code: CentralLabBranch) => {
  return centralLabBranchOptions.find((branch) => branch.value === code);
};

export const requiredReportInOptions = [
  { value: ReportLanguage.TH, label: 'Thai' },
  { value: ReportLanguage.EN, label: 'English' },
];

export const trInformOptions = [
  { value: TRInformChannel.EMAIL, label: 'Email' },
  { value: TRInformChannel.LINE, label: 'LINE' },
];

export const testReportTransferOptions = [
  { value: TestReportTransfer.BY_HAND, label: 'By hand' },
  { value: TestReportTransfer.REPORT_ADDRESS, label: 'Use Report Address' },
  { value: TestReportTransfer.INVOICE_ADDRESS, label: 'Use Invoice Address' },
  { value: TestReportTransfer.OTHER, label: 'Other Address' },
];

export const objectivesOptions = [
  { value: Objective.GENERAL_INFORMATION, label: 'General Information' },
  { value: Objective.OTHER, label: 'Other' },
];

export const moreInformationOptions = [
  {
    value: MoreInformation.SHOW_STANDARD_LIMITATION,
    label: 'Show Standard Limitation (please specify)',
  },
  {
    value: MoreInformation.SHOW_STANDARD_VALUES_AND_STATEMENT_OF_CONFORMITY,
    label: 'Show Standard Values and Statement of Conformity (Charge)',
  },
  {
    value: MoreInformation.THE_MEASUREMENT_UNCERTAINTY,
    label: 'The Measurement Uncertainty (Charge)',
  },
];

export const containerAfterTestedOptions = [
  {
    value: ContainerAfterTested.SAMPLE_RETURN,
    label: 'Sample Return (Within 15 days after sample submission)',
  },
  {
    value: ContainerAfterTested.CONTAINER_RETURN,
    label: 'Container Return Only',
  },
  { value: ContainerAfterTested.NO_RETURN, label: 'No Return' },
];

export const temperatureAtSampleReceivedOptions = [
  { value: SampleTemperature.ROOM, label: 'Room Temperature' },
  { value: SampleTemperature.CHILLED, label: 'Chilled' },
  { value: SampleTemperature.FROZEN, label: 'Frozen' },
];

export const sampleDeliveryMeansOptions = [
  { value: DeliveryMeans.CLT_STAFF_PICKUP, label: 'Pickup by CLT Staff' },
  { value: DeliveryMeans.CLT_STAFF_SAMPLING, label: 'By CLT Staff Sampling' },
  { value: DeliveryMeans.HAND, label: 'By Hand' },
  { value: DeliveryMeans.LOGISTIC, label: 'By Logistic' },
  { value: DeliveryMeans.OTHER, label: 'Other' },
];

export const sampleConditionOptions = [
  { value: SampleCondition.NORMAL, label: 'Normal' },
  { value: SampleCondition.SPECIAL, label: 'Special' },
];

export const testMethodOptions = [
  { value: TestMethod.LAB, label: 'Laboratory Method' },
  { value: TestMethod.CUSTOMER, label: 'Customer Method' },
];

export const paymentOptions = [
  { value: PaymentMethod.CASH, label: 'Cash' },
  { value: PaymentMethod.CHEQUE, label: 'Cheque' },
  { value: PaymentMethod.CREDIT_CARD, label: 'Credit Card' },
  { value: PaymentMethod.CREDIT, label: 'Credit' },
  { value: PaymentMethod.TRANSFER, label: 'Transfer' },
];

// Generic utility function to get display name from options array
export const getDisplayNameFromOptions = <T extends { value: string; label: string }>(
  options: readonly T[],
  value: string | string[]
): string => {
  if (Array.isArray(value)) {
    return value
      .map((val) => {
        const option = options.find((opt) => opt.value === val);
        return option?.label || val;
      })
      .join(', ');
  }
  const option = options.find((opt) => opt.value === value);
  return option?.label || value;
};

// Helper function to format required report in languages
export const formatRequiredReportIn = (languages: string[]): string => {
  if (!languages || languages.length === 0) return EMPTY_VALUE;
  const formatted = languages
    .map((lang) => (lang === 'th' ? 'Thai' : 'English'))
    .join(', ');
  return formatted;
};

/** Get comma-separated sub-plan display names for a service and selected sub-plan ids */
export const getSubPlanDisplayNames = (
  serviceId: string,
  subPlanIds: string[]
): string => {
  if (!subPlanIds?.length) return EMPTY_VALUE;
  const service = labServiceOptions.find((s) => s.value === serviceId);
  if (!service?.subPlans?.length) return subPlanIds.join(', ');
  const names = subPlanIds
    .map((id) => service.subPlans.find((p) => p.id === id)?.name ?? id)
    .filter(Boolean);
  return names.length > 0 ? names.join(', ') : EMPTY_VALUE;
};
