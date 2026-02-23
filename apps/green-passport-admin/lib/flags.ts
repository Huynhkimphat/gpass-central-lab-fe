import { postHogAdapter } from '@flags-sdk/posthog';
import { flag } from '@vercel/flags/next';

// only use PostHog when the env var is available, otherwise fall back to just the decide function
export const loginWithOtp = flag<boolean>({
  key: 'login-with-otp',
  defaultValue: true,
  ...(process.env.NEXT_PUBLIC_POSTHOG_KEY && {
    adapter: postHogAdapter.isFeatureEnabled(),
  }),
  description: 'Enable OTP-based login instead of email/password',
  decide() {
    return process.env.FLAG_LOGIN_WITH_OTP !== 'false';
  },
});
