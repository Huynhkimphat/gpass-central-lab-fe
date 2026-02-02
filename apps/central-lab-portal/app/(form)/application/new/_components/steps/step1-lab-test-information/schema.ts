import z from 'zod';

import { REQUIRED_MESSAGE } from '@/app/(form)/application/new/_lib/utils';
import { phoneNumberRegex } from '@/lib/constants';
import { CentralLabBranch, LabService } from '@/types/central-lab-form';

// Helper to convert Enum to Zod-friendly tuple for z.enum()
const enumToValues = <T extends Record<string, string>>(e: T) =>
  Object.values(e) as [string, ...string[]];

export const step1LabTestInformationSchema = z.object({
  labService: z.enum(enumToValues(LabService), {
    message: REQUIRED_MESSAGE,
  }),
  subPlans: z.array(z.string()).min(1, 'Please select at least one sub-plan'),
  serviceTotalPrice: z.number().min(0),
  sampleName: z.string().trim().min(1, REQUIRED_MESSAGE),
  sampleQuantity: z.coerce.number().min(1, REQUIRED_MESSAGE),
  gapNumber: z.string().trim().optional(),
  centralLabBranch: z.enum(CentralLabBranch, {
    message: 'Please select at least one Central Lab',
  }),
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

export type Step1LabTestInformationData = z.infer<typeof step1LabTestInformationSchema>;
