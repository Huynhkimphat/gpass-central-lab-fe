import z from 'zod';

import { REQUIRED_MESSAGE } from '@/app/(form)/application/new/_lib/utils';

export const step3SummaryAndSubmitSchema = z.object({
  sendBy: z.string().trim().min(1, REQUIRED_MESSAGE),
});

export type Step3SummaryAndSubmitData = z.infer<typeof step3SummaryAndSubmitSchema>;
