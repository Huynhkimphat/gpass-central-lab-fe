import z from 'zod';

import { REQUIRED_MESSAGE } from '@/app/(form)/application/new/_lib/utils';
import { CentralLabBranch, LabService } from '@/types/central-lab-form';

// Helper to convert Enum to Zod-friendly tuple for z.enum()
const enumToValues = <T extends Record<string, string>>(e: T) =>
  Object.values(e) as [string, ...string[]];

export const step1ServiceSelectionSchema = z.object({
  labService: z.enum(enumToValues(LabService), {
    message: REQUIRED_MESSAGE,
  }),
  subPlans: z.array(z.string()).min(1, 'Please select at least one sub-plan'),
  serviceTotalPrice: z.number().min(0),
  sampleName: z.string().trim().min(1, REQUIRED_MESSAGE),
  sampleQuantity: z.number().min(1, REQUIRED_MESSAGE),
  gapNumber: z.string().trim().optional(),
  centralLabBranch: z.enum(enumToValues(CentralLabBranch), {
    message: 'Please select at least one Central Lab',
  }),
});

export type Step1ServiceSelectionData = z.infer<typeof step1ServiceSelectionSchema>;
