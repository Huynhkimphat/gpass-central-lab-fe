import z from 'zod';

import { AUTO_FILLED } from '@/lib/constants';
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
} from '@/types/central-lab-form';

import { step1LabTestInformationSchema } from '../_components/steps/step1-lab-test-information/schema';
import { step2SampleSchema } from '../_components/steps/step2-sample/schema';
import { step3OptionSchema } from '../_components/steps/step3-option/schema';
import { step4SummaryAndSubmitSchema } from '../_components/steps/step4-summary-and-submit/schema';
import { REQUIRED_MESSAGE } from './utils';

export const centralLabApplicationSchema = z
  .object({
    step1LabTestInformation: step1LabTestInformationSchema,
    step2Sample: step2SampleSchema,
    step3Option: step3OptionSchema,
    step4SummaryAndSubmit: step4SummaryAndSubmitSchema,
  })
  .superRefine((data, ctx) => {
    const { step1LabTestInformation, step3Option } = data;

    if (step3Option.trInform === TRInformChannel.FAX) {
      if (
        !step1LabTestInformation.contactPersonFax ||
        step1LabTestInformation.contactPersonFax.trim().length === 0
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: REQUIRED_MESSAGE,
          path: ['step1LabTestInformation', 'contactPersonFax'],
        });
      }
    }

    if (step3Option.trInform === TRInformChannel.LINE) {
      if (
        !step1LabTestInformation.contactPersonLineId ||
        step1LabTestInformation.contactPersonLineId.trim().length === 0
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: REQUIRED_MESSAGE,
          path: ['step1LabTestInformation', 'contactPersonLineId'],
        });
      }
    }

    if (step3Option.trInform === TRInformChannel.EMAIL) {
      if (
        !step1LabTestInformation.contactPersonEmail ||
        step1LabTestInformation.contactPersonEmail.trim().length === 0
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: REQUIRED_MESSAGE,
          path: ['step1LabTestInformation', 'contactPersonEmail'],
        });
      }
    }
  });

export type CentralLabApplicationData = z.infer<typeof centralLabApplicationSchema>;

export const centralLabApplicationDefaultValues: CentralLabApplicationData = {
  step1LabTestInformation: {
    labService: '',
    centralLabBranch: CentralLabBranch.BANGKOK,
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
  step2Sample: {
    objectives: Objective.THAI_FDA_SUBMIT,
    objectivesOther: '',
    moreInformation: MoreInformation.SHOW_STANDARD_VALUES_AND_STATEMENT_OF_CONFORMITY,
    standardLimitation: '',
    containerAfterTested: ContainerAfterTested.SAMPLE_RETURN,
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
  },
  step3Option: {
    testMethod: TestMethod.LAB,
    remark: '',
    payment: PaymentMethod.TRANSFER,
    taxCompanyName: '',
    taxCompanyAddress: '',
    taxIdentificationNumber: '',
    branchName: '',
    requiredReportIn: [ReportLanguage.TH],
    originalTRTransfer: true,
    byPost: ByPostOption.REPORT_ADDRESS,
    byPostAddress: '',
    trInform: TRInformChannel.EMAIL,
  },
  step4SummaryAndSubmit: {
    sendBy: `Mr. Johnathan ${AUTO_FILLED}`,
  },
};
