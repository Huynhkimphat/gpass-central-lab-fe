import z from 'zod';

import { AUTO_FILLED } from '@/lib/constants';
import {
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

import { step1ServiceSelectionSchema } from '../_components/steps/step1-service-selection/schema';
import { step2ApplicantInformationSchema } from '../_components/steps/step2-applicant-information/schema';
import { step3SampleSchema } from '../_components/steps/step3-sample/schema';
import { step4SummaryAndSubmitSchema } from '../_components/steps/step4-summary-and-submit/schema';

export const centralLabApplicationSchema = z.object({
  step1ServiceSelection: step1ServiceSelectionSchema,
  step2ApplicantInformation: step2ApplicantInformationSchema,
  step3Sample: step3SampleSchema,
  step4SummaryAndSubmit: step4SummaryAndSubmitSchema,
});

export type CentralLabApplicationData = z.infer<typeof centralLabApplicationSchema>;

export const centralLabApplicationDefaultValues: CentralLabApplicationData = {
  step1ServiceSelection: {
    labService: LabService.EXPORT_TO_CHINA,
    subPlans: ['basic-yellow-2', 'cadmium'],
    serviceTotalPrice: 0,
    sampleName: 'Durian Monthong',
    sampleQuantity: 1,
    gapNumber: '',
    centralLabBranch: CentralLabBranch.BANGKOK,
  },
  step2ApplicantInformation: {
    companyNameEn: '',
    companyNameTh: `ทุเรียนทองบางกอก ${AUTO_FILLED}`,
    companyAddressEn: '',
    companyAddressTh: `173 Bang Khun Thian-Chai Thalae Rd, Tha Kham, Bang Khun Thian ${AUTO_FILLED}`,
    contactPersonName: `Santichai ${AUTO_FILLED}`,
    contactPersonPotision: '',
    contactPersonTel: `843 253 212 ${AUTO_FILLED}`,
    contactPersonFax: '',
    contactPersonMobile: '',
    contactPersonLineId: '',
    contactPersonEmail: `santichai@gmail.com`,
  },
  step3Sample: {
    objectives: [Objective.GENERAL_INFORMATION, Objective.OTHER],
    objectivesOther: '',
    moreInformation: [MoreInformation.SHOW_STANDARD_LIMITATION],
    standardLimitation: '',
    containerAfterTested: ContainerAfterTested.NO_RETURN,
    temperatureAtSampleReceived: SampleTemperature.ROOM,
    sampleDeliveryMeans: DeliveryMeans.CLT_STAFF_PICKUP,
    sampleDeliveryMeansOther: '',
    sampleList: [
      {
        sampleName: 'Sample 1',
        customerCode: '',
        quantityPerContainer: 1,
        containerUnit: 'ton',
        totalContainer: 1,
        sampleCondition: SampleCondition.NORMAL,
        testItem: 'Test Item 1',
      },
    ],
    // Fields moved from Step 3
    testMethod: TestMethod.LAB,
    remark: '',
    payment: PaymentMethod.TRANSFER,
    requiredReportIn: [ReportLanguage.TH],
    testReportTransfer: TestReportTransfer.REPORT_ADDRESS,
    byPostAddress: '',
    trInform: TRInformChannel.EMAIL,
  },
  step4SummaryAndSubmit: {
    sendBy: `Mr. Johnathan ${AUTO_FILLED}`,
  },
};
