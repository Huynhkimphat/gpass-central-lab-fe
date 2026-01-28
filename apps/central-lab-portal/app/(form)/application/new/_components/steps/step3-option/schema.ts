import z from 'zod';

import { REQUIRED_MESSAGE } from '@/app/(form)/application/new/_lib/utils';
import { phoneNumberRegex } from '@/lib/constants';
import {
  ByPostOption,
  PaymentMethod,
  ReportLanguage,
  TRInformChannel,
  TestMethod,
} from '@/types/central-lab-form';

export const step3OptionSchema = z
  .object({
    testMethod: z.enum(TestMethod, {
      message: REQUIRED_MESSAGE,
    }),
    remark: z
      .string()
      .trim()
      .max(1000, 'Remark must be less than 1000 characters')
      .optional()
      .or(z.literal('')),
    payment: z.enum(PaymentMethod, {
      message: REQUIRED_MESSAGE,
    }),

    taxCompanyName: z.string().trim().optional().or(z.literal('')),
    taxCompanyAddress: z.string().trim().optional().or(z.literal('')),
    taxIdentificationNumber: z.string().trim().optional().or(z.literal('')),
    branchName: z.string().trim().optional().or(z.literal('')),

    requiredReportIn: z
      .array(z.enum(ReportLanguage), {
        message: REQUIRED_MESSAGE,
      })
      .min(1, REQUIRED_MESSAGE),
    originalTRTransfer: z.boolean(),
    byPost: z.enum(ByPostOption, {
      message: REQUIRED_MESSAGE,
    }),
    byPostAddress: z.string().trim().optional(),
    trInform: z.enum(TRInformChannel, {
      message: REQUIRED_MESSAGE,
    }),
  })
  .refine(
    (data) => {
      if (data.byPost === ByPostOption.OTHER) {
        return data.byPostAddress && data.byPostAddress.trim().length > 0;
      }
      return true;
    },
    {
      message: REQUIRED_MESSAGE,
      path: ['byPostAddress'],
    }
  )
  .superRefine((data, ctx) => {
    const taxFields = [
      { key: 'taxCompanyName', value: data.taxCompanyName },
      { key: 'taxCompanyAddress', value: data.taxCompanyAddress },
      { key: 'taxIdentificationNumber', value: data.taxIdentificationNumber },
      { key: 'branchName', value: data.branchName },
    ] as const;

    const filledTaxFields = taxFields.filter(
      (field) => field.value && field.value.trim().length > 0
    );

    if (filledTaxFields.length > 0 && filledTaxFields.length < taxFields.length) {
      for (const field of taxFields) {
        if (!field.value || field.value.trim().length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: REQUIRED_MESSAGE,
            path: [field.key],
          });
        }
      }
    }

    if (data.taxIdentificationNumber && data.taxIdentificationNumber.trim().length > 0) {
      if (!/^[0-9]{13}$/.test(data.taxIdentificationNumber.trim())) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Invalid tax identification number',
          path: ['taxIdentificationNumber'],
        });
      }
    }
  });

export type Step3OptionData = z.infer<typeof step3OptionSchema>;
