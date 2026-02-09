import { UserRole } from '@/app/(dashboard)/users/_lib/type';

/**
 * Onboarding token validation response
 */
export interface OnboardingTokenData {
  email: string;
  role: UserRole | string;
  invitedBy?: string;
  expiresAt?: string;
  isValid: boolean;
}

/**
 * Onboarding form payload
 */
export interface OnboardingPayload {
  token: string;
  firstName: string;
  lastName: string;
  password: string;
  phoneNumber?: string;
  department?: string;
  position?: string;
  labBranch?: string;
}

/**
 * Onboarding completion response
 */
export interface OnboardingResponse {
  message: string;
  data?: {
    id: string;
    email: string;
    redirectUrl?: string;
  };
}

/**
 * Page props for onboarding page
 */
export interface OnboardingPageProps {
  params: Promise<{
    token: string;
  }>;
}
