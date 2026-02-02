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
  TRInformChannel,
  TestMethod,
  TestReportTransfer,
} from '@/types/central-lab-form';

export const REQUIRED_MESSAGE = 'This field is required';

export const labServiceOptions = [
  {
    value: LabService.EXPORT_TO_CHINA,
    label: 'Export to China',
    description: 'Regulatory compliance testing for Chinese market export.',
    price: 5885,
    testingTime: '24 hours',
  },
  {
    value: LabService.CADMIUM,
    label: 'Cadmium',
    description: 'Heavy metal analysis and toxic element detection.',
    price: 500,
    testingTime: '3 hours',
  },
  {
    value: LabService.GMP_DURIAN,
    label: 'GMP Durian',
    description: 'Good Manufacturing Practice certification for durian.',
    price: 7490,
    testingTime: '5-7 days',
  },
  {
    value: LabService.GMP_MANGOSTEEN,
    label: 'GMP Mangosteen',
    description: 'Quality assurance and GMP standard auditing.',
    price: 3745,
    testingTime: '5-7 days',
  },
  // {
  //   value: LabService.OTHER,
  //   label: 'Other',
  //   description: 'Customized testing parameters upon request.',
  //   price: 0,
  // },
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
