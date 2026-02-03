import { z } from 'zod';

/**
 * Email/Password Login Schema
 */
export const emailLoginSchema = z.object({
  email: z.string().trim().email('Invalid email address'),
  password: z.string().trim().min(1, 'Password is required'),
});

export type EmailLoginInput = z.infer<typeof emailLoginSchema>;

/**
 * Phone/PIN Login Schema
 */
export const pinLoginSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(
      /^\+?[1-9]\d{7,14}$/,
      'Invalid phone number format. Use international format (e.g., +84909090909)'
    ),
  pin: z
    .string()
    .trim()
    .min(4, 'PIN must be at least 4 digits')
    .max(6, 'PIN must not exceed 6 digits')
    .regex(/^\d+$/, 'PIN must contain only digits'),
});

export type PinLoginInput = z.infer<typeof pinLoginSchema>;

/**
 * Validate email login credentials
 */
export function validateEmailLogin(data: unknown) {
  return emailLoginSchema.safeParse(data);
}

/**
 * Validate phone/PIN login credentials
 */
export function validatePinLogin(data: unknown) {
  return pinLoginSchema.safeParse(data);
}
