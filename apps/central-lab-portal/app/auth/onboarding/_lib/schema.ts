import { z } from 'zod';

import { phoneNumberRegex } from '@/lib/constants';

/**
 * Onboarding form validation schema (no password - OTP-based auth)
 */
export const onboardingFormSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  phoneNumber: z
    .string()
    .trim()
    .regex(phoneNumberRegex, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
  department: z.string().trim().optional(),
  position: z.string().trim().optional(),
  labBranch: z.string().trim().optional(),
});

export type OnboardingFormData = z.infer<typeof onboardingFormSchema>;
