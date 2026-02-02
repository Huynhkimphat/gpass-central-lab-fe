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

export const REQUIRED_MESSAGE = 'This field is required';

export const labServiceOptions: ServiceInfo[] = [
  {
    value: LabService.EXPORT_TO_CHINA,
    label: 'Export to China',
    description: 'Comprehensive testing for China export standards.',
    testingTime: '7-10 Days',
    price: 5885,
    selectionType: 'multi',
    subPlans: [
      { id: 'basic-yellow-2', name: 'Basic yellow 2', price: 3785 },
      { id: 'cadmium', name: 'Cadmium', price: 2100 },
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
      { id: 'water', name: 'Water', price: 500 },
      { id: 'soil', name: 'Soil', price: 500 },
      { id: 'leaves', name: 'Leaves', price: 500 },
      { id: 'flowers', name: 'Flowers', price: 500 },
      { id: 'fertilizer', name: 'Fertilizer', price: 500 },
    ],
  },
  {
    value: LabService.GENERAL_FRUITS,
    label: 'General fruits',
    description: 'Quality and safety testing for various fruit types.',
    testingTime: '3-5 Days',
    price: 0,
    selectionType: 'single',
    subPlans: [
      { id: 'durian', name: 'Durian', price: 1200 },
      { id: 'longan', name: 'Longan', price: 1000 },
      { id: 'mangosteen', name: 'Mangosteen', price: 1100 },
      { id: 'rambutan', name: 'Rambutan', price: 900 },
      { id: 'pomelo', name: 'Pomelo', price: 1300 },
      { id: 'mango', name: 'Mango', price: 1050 },
      { id: 'pineapple', name: 'Pineapple', price: 950 },
      { id: 'lychee', name: 'Lychee', price: 1150 },
      { id: 'banana', name: 'Banana', price: 800 },
      { id: 'coconut', name: 'Coconut', price: 1250 },
      { id: 'papaya', name: 'Papaya', price: 850 },
      { id: 'guava', name: 'Guava', price: 900 },
      { id: 'rose-apple', name: 'Rose Apple', price: 1100 },
      { id: 'jackfruit', name: 'Jackfruit', price: 1400 },
      { id: 'dragon-fruit', name: 'Dragon Fruit', price: 1000 },
      { id: 'passion-fruit', name: 'Passion Fruit', price: 1200 },
      { id: 'tamarind', name: 'Tamarind', price: 950 },
      { id: 'custard-apple', name: 'Custard Apple', price: 1050 },
      { id: 'langsat', name: 'Langsat', price: 1150 },
      { id: 'santol', name: 'Santol', price: 1000 },
    ],
  },
];

export const centralLabBranchOptions = [
  { value: CentralLabBranch.BANGKOK, label: 'Bangkok Branch' },
  { value: CentralLabBranch.CHIANG_MAI, label: 'Chiang Mai Branch' },
  { value: CentralLabBranch.KHON_KAEN, label: 'Khon Kaen Branch' },
  { value: CentralLabBranch.SONGKHLA, label: 'Songkhla Branch' },
  { value: CentralLabBranch.CHACHOENGSAO, label: 'Chachoengsao Branch' },
  { value: CentralLabBranch.SAMUT_SAKHON, label: 'Samut Sakhon Branch' },
];

export const requiredReportInOptions = [
  { value: ReportLanguage.TH, label: 'Thai' },
  { value: ReportLanguage.EN, label: 'English' },
];

export const trInformOptions = [
  { value: TRInformChannel.EMAIL, label: 'Email' },
  { value: TRInformChannel.FAX, label: 'Fax' },
  { value: TRInformChannel.LINE, label: 'LINE' },
];

export const testReportTransferOptions = [
  { value: TestReportTransfer.BY_HAND, label: 'By hand' },
  { value: TestReportTransfer.REPORT_ADDRESS, label: 'Use Report Address' },
  { value: TestReportTransfer.INVOICE_ADDRESS, label: 'Use Invoice Address' },
  { value: TestReportTransfer.OTHER, label: 'Other Address' },
];

export const objectivesOptions = [
  { value: Objective.THAI_FDA_SUBMIT, label: 'Thai FDA Submit' },
  { value: Objective.GENERAL_INFORMATION, label: 'General Information' },
  { value: Objective.RESEARCH, label: 'Research' },
  { value: Objective.HEALTH_CERTIFICATE, label: 'Health Certificate' },
  { value: Objective.DOMESTIC_CONSUME, label: 'Domestic Consume' },
  { value: Objective.EXPORT_TO_COUNTRY, label: 'Export to Country' },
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
