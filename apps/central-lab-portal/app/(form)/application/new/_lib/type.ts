import { ApplicationData } from '@/app/(dashboard)/application/_lib/type';

import type {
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
} from '../../../../../types/central-lab-form';

export interface Step1ServiceSelection {
  labService: LabService;
  subPlans: string[];
  serviceTotalPrice: number;
  sampleName: string;
  sampleQuantity: number;
  gapNumber?: string;
  centralLabBranch: CentralLabBranch;
}

export interface Step2ApplicantInformation {
  companyNameEn: string;
  companyNameTh: string;
  companyAddressEn: string;
  companyAddressTh: string;
  contactPersonName: string;
  contactPersonPotision: string;
  contactPersonTel: string;
  contactPersonFax: string;
  contactPersonMobile: string;
  contactPersonLineId: string;
  contactPersonEmail: string;
}

export interface SampleListItem {
  sampleName: string;
  customerCode: string;
  quantityPerContainer: number;
  containerUnit: string;
  totalContainer: number;
  sampleCondition: SampleCondition;
  testItem: string;
}

export interface Step3Sample {
  objectives: Objective[];
  objectivesOther: string;
  moreInformation: MoreInformation[];
  standardLimitation: string;
  containerAfterTested: ContainerAfterTested;
  temperatureAtSampleReceived: SampleTemperature;
  sampleDeliveryMeans: DeliveryMeans;
  sampleDeliveryMeansOther: string;
  sampleList: SampleListItem[];
  // Fields moved from Step 3
  testMethod: TestMethod;
  remark: string;
  payment: PaymentMethod;
  requiredReportIn: ReportLanguage[];
  testReportTransfer: TestReportTransfer;
  byPostAddress: string;
  trInform: TRInformChannel;
}

export interface Step4SummaryAndSubmit {
  sendBy: string;
}

export interface ApplicationContent {
  step1ServiceSelection: Step1ServiceSelection;
  step2ApplicantInformation: Step2ApplicantInformation;
  step3Sample: Step3Sample;
  step4SummaryAndSubmit: Step4SummaryAndSubmit;
}

export interface ApplicationDetailResponse {
  message: string;
  msgCode: string;
  data: ApplicationData;
  reqId: string;
}
