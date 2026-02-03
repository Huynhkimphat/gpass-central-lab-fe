import z from 'zod';

import { REQUIRED_MESSAGE } from '@/app/(form)/application/new/_lib/utils';
import {
  ContainerAfterTested,
  DeliveryMeans,
  MoreInformation,
  PaymentMethod,
  ReportLanguage,
  SampleCondition,
  SampleTemperature,
  TRInformChannel,
  TestMethod,
  TestReportTransfer,
} from '@/types/central-lab-form';

// Helper to convert Enum to Zod-friendly tuple for z.enum()
const enumToValues = <T extends Record<string, string>>(e: T) =>
  Object.values(e) as [string, ...string[]];

export const step3SampleSchema = z
  .object({
    objectives: z.array(z.string()).min(1, REQUIRED_MESSAGE),
    objectivesOther: z.string().trim().optional(),
    moreInformation: z.array(z.string()).min(1, REQUIRED_MESSAGE).optional(),
    standardLimitation: z.string().trim().optional(),
    containerAfterTested: z.enum(enumToValues(ContainerAfterTested), {
      message: REQUIRED_MESSAGE,
    }),
    temperatureAtSampleReceived: z.enum(enumToValues(SampleTemperature), {
      message: REQUIRED_MESSAGE,
    }),
    sampleDeliveryMeans: z.enum(enumToValues(DeliveryMeans), {
      message: REQUIRED_MESSAGE,
    }),
    sampleDeliveryMeansOther: z.string().trim().optional(),
    sampleList: z
      .array(
        z.object({
          sampleName: z.string().trim().min(1, REQUIRED_MESSAGE),
          customerCode: z.string().trim().optional(),
          quantityPerContainer: z.number().min(1, REQUIRED_MESSAGE),
          containerUnit: z.string().trim().min(1, REQUIRED_MESSAGE),
          totalContainer: z.number().min(1, REQUIRED_MESSAGE),
          sampleCondition: z.enum(enumToValues(SampleCondition), {
            message: REQUIRED_MESSAGE,
          }),
          testItem: z.string().trim().min(1, REQUIRED_MESSAGE),
        })
      )
      .min(1, 'At least one sample is required'),

    // Fields moved from Step 3
    testMethod: z.enum(enumToValues(TestMethod), {
      message: REQUIRED_MESSAGE,
    }),
    remark: z
      .string()
      .trim()
      .max(1000, 'Remark must be less than 1000 characters')
      .optional()
      .or(z.literal('')),
    payment: z.enum(enumToValues(PaymentMethod), {
      message: REQUIRED_MESSAGE,
    }),
    requiredReportIn: z
      .array(z.enum(enumToValues(ReportLanguage)), {
        message: REQUIRED_MESSAGE,
      })
      .min(1, REQUIRED_MESSAGE),
    testReportTransfer: z.enum(enumToValues(TestReportTransfer), {
      message: REQUIRED_MESSAGE,
    }),
    byPostAddress: z.string().trim().optional(),
    trInform: z.enum(enumToValues(TRInformChannel), {
      message: REQUIRED_MESSAGE,
    }),
  })
  .refine(
    (data) => {
      if (data.testReportTransfer === TestReportTransfer.OTHER) {
        return data.byPostAddress && data.byPostAddress.trim().length > 0;
      }
      return true;
    },
    {
      message: REQUIRED_MESSAGE,
      path: ['byPostAddress'],
    }
  );

export type Step3SampleData = z.infer<typeof step3SampleSchema>;
