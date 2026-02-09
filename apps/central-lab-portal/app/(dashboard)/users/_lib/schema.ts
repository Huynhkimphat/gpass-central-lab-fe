import { z } from 'zod';

import { phoneNumberRegex } from '@/lib/constants';

/**
 * Edit profile form validation schema
 * For updating user profile information
 */
export const editProfileSchema = z.object({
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
});

export type EditProfileFormData = z.infer<typeof editProfileSchema>;

/**
 * Edit role form validation schema
 * For updating user role and permissions (admin only)
 */
export const editRoleSchema = z.object({
  role: z.string().min(1, 'Role is required'),
  permissions: z.array(z.string()).optional(),
});

export type EditRoleFormData = z.infer<typeof editRoleSchema>;
