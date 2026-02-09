import { z } from 'zod';

import { phoneNumberRegex } from '@/lib/constants';

export const editMyProfileSchema = z.object({
  displayName: z.string().trim().optional().or(z.literal('')),
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  phoneNumber: z
    .string()
    .trim()
    .regex(phoneNumberRegex, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
  avatarUrl: z.string().trim().url('Invalid URL').optional().or(z.literal('')),
});

export type EditMyProfileFormData = z.infer<typeof editMyProfileSchema>;
