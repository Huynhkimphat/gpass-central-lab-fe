import z from 'zod';

import { REQUIRED_MESSAGE } from '@/app/(form)/application/new/_lib/utils';
import { phoneNumberRegex } from '@/lib/constants';

export const step2ApplicantInformationSchema = z.object({
  companyNameEn: z.string().trim().optional(),
  companyNameTh: z.string().trim().min(1, REQUIRED_MESSAGE),
  companyAddressEn: z.string().trim().optional(),
  companyAddressTh: z.string().trim().min(1, REQUIRED_MESSAGE),

  contactPersonName: z.string().trim().min(1, REQUIRED_MESSAGE),
  contactPersonPotision: z.string().trim().optional(),
  contactPersonTel: z
    .string()
    .trim()
    .min(1, REQUIRED_MESSAGE)
    .regex(phoneNumberRegex, 'Invalid phone number'),
  contactPersonFax: z.string().trim().optional(),
  contactPersonMobile: z
    .string()
    .trim()
    .regex(phoneNumberRegex, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
  contactPersonLineId: z.string().trim().optional(),
  contactPersonEmail: z.email('Invalid email address').optional().or(z.literal('')),
});

export type Step2ApplicantInformationData = z.infer<
  typeof step2ApplicantInformationSchema
>;
