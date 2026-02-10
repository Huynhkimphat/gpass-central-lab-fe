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

/**
 * OTP Request Schema (step 1 - email only)
 */
export const otpRequestSchema = z.object({
  email: z.string().trim().email('Invalid email address'),
});

export type OtpRequestInput = z.infer<typeof otpRequestSchema>;

/**
 * OTP Verify Schema (step 2 - email + 6-digit OTP)
 */
export const otpVerifySchema = z.object({
  email: z.string().trim().email('Invalid email address'),
  otp: z
    .string()
    .trim()
    .length(6, 'OTP must be 6 digits')
    .regex(/^\d+$/, 'OTP must contain only digits'),
});

export type OtpVerifyInput = z.infer<typeof otpVerifySchema>;

/**
 * Validate OTP request credentials
 */
export function validateOtpRequest(data: unknown) {
  return otpRequestSchema.safeParse(data);
}

/**
 * Validate OTP verify credentials
 */
export function validateOtpVerify(data: unknown) {
  return otpVerifySchema.safeParse(data);
}
