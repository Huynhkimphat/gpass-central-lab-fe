import { postHogAdapter } from '@flags-sdk/posthog';
import { flag } from '@vercel/flags/next';

export const loginWithOtp = flag<boolean>({
  key: 'login-with-otp',
  defaultValue: true,
  adapter: postHogAdapter.isFeatureEnabled(),
  description: 'Enable OTP-based login instead of email/password',
  decide() {
    return process.env.FLAG_LOGIN_WITH_OTP !== 'false';
  },
});
