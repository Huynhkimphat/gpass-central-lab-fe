import { z } from 'zod';

import { phoneNumberRegex } from '@/lib/constants';

/**
 * Password validation requirements:
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 */
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

/**
 * Onboarding form validation schema
 */
export const onboardingFormSchema = z
  .object({
    // Profile Information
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

    // Password Setup
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type OnboardingFormData = z.infer<typeof onboardingFormSchema>;
