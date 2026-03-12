'use client';

import Form from 'next/form';
import { startTransition, useActionState, useEffect, useState } from 'react';

import { ArrowLeft } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Label } from '@/components/ui/label';
import { useTranslation } from '@/providers/locale-context';

import { requestOtpAction, verifyOtpAction } from '../_lib/actions';
import type { LoginState } from '../_lib/type';

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;

export default function LoginWithEmailOTP({ callbackUrl }: { callbackUrl?: string }) {
  'use memo';
  const { t } = useTranslation();

  // Step 1: Request OTP
  const [requestState, requestFormAction, isRequestPending] = useActionState<
    LoginState | null,
    FormData
  >(requestOtpAction, null);

  // Step 2: Verify OTP
  const [verifyState, verifyFormAction, isVerifyPending] = useActionState<
    LoginState | null,
    FormData
  >(verifyOtpAction, null);

  // Determine current step from server state
  const currentStep = requestState?.step === 'verify' ? 'verify' : 'request';
  const email = requestState?.email ?? '';

  // OTP value managed in client state
  const [otpValue, setOtpValue] = useState('');

  // Resend countdown — start when entering verify step
  const [resendCountdown, setResendCountdown] = useState(0);

  useEffect(() => {
    if (currentStep === 'verify' && resendCountdown === 0) {
      setResendCountdown(RESEND_COOLDOWN_SECONDS);
    }
  }, [currentStep]);

  useEffect(() => {
    if (resendCountdown <= 0) return;
    const id = setInterval(() => setResendCountdown((c) => c - 1), 1000);
    return () => clearInterval(id);
  }, [resendCountdown > 0]);

  // Handle resend OTP
  const handleResend = () => {
    if (resendCountdown > 0) return;
    const formData = new FormData();
    formData.append('email', email);
    if (callbackUrl) formData.append('callbackUrl', callbackUrl);
    startTransition(() => requestFormAction(formData));
    setResendCountdown(RESEND_COOLDOWN_SECONDS);
    setOtpValue('');
  };

  // Auto-submit when OTP is complete
  const handleOtpChange = (value: string) => {
    setOtpValue(value);
    if (value.length === OTP_LENGTH) {
      const formData = new FormData();
      formData.append('email', email);
      formData.append('otp', value);
      if (callbackUrl) formData.append('callbackUrl', callbackUrl);
      startTransition(() => verifyFormAction(formData));
    }
  };

  // Handle manual verify
  const handleVerify = () => {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('otp', otpValue);
    if (callbackUrl) formData.append('callbackUrl', callbackUrl);
    startTransition(() => verifyFormAction(formData));
  };

  // Handle "Back to email" - reset to step 1
  const handleBackToEmail = () => {
    window.location.reload();
  };

  // --- STEP 1: Email input ---
  if (currentStep === 'request') {
    return (
      <Form action={requestFormAction} className='space-y-4 bg-background p-3 rounded-xl'>
        <input type='hidden' name='callbackUrl' value={callbackUrl ?? ''} />
        {requestState?.error && !requestState?.fieldErrors && (
          <Alert variant='destructive'>
            <AlertDescription>{requestState.error}</AlertDescription>
          </Alert>
        )}

        <div className='space-y-2'>
          <Label htmlFor='email'>{t('login.email-label')}</Label>
          <Input
            id='email'
            name='email'
            type='email'
            placeholder={t('login.username-placeholder')}
            disabled={isRequestPending}
            required
            className={requestState?.fieldErrors?.email ? 'border-red-500' : ''}
          />
          {requestState?.fieldErrors?.email && (
            <p className='text-sm text-red-500'>{requestState.fieldErrors.email[0]}</p>
          )}
        </div>

        <Button
          type='submit'
          size='lg'
          className='w-full h-12'
          disabled={isRequestPending}
        >
          {isRequestPending ? t('login.sending-otp') : t('login.continue-button')}
        </Button>
      </Form>
    );
  }

  // --- STEP 2: OTP verification ---
  return (
    <div className='space-y-4 bg-background p-3 rounded-xl'>
      {/* Back button */}
      <button
        type='button'
        onClick={handleBackToEmail}
        className='flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors'
      >
        <ArrowLeft className='h-4 w-4' />
        {t('login.back-to-email')}
      </button>

      {/* Info text */}
      <div className='text-center space-y-1'>
        <p className='text-sm text-muted-foreground'>{t('login.otp-sent-to')}</p>
        <p className='font-medium'>{email}</p>
      </div>

      {verifyState?.error && (
        <Alert variant='destructive'>
          <AlertDescription>{verifyState.error}</AlertDescription>
        </Alert>
      )}

      {/* OTP Input */}
      <div className='flex justify-center'>
        <InputOTP
          maxLength={OTP_LENGTH}
          value={otpValue}
          onChange={handleOtpChange}
          disabled={isVerifyPending}
        >
          <InputOTPGroup>
            {Array.from({ length: OTP_LENGTH }).map((_, i) => (
              <InputOTPSlot className='h-12 w-12 text-lg' key={i} index={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>

      {/* Manual verify button */}
      <Button
        type='button'
        size='lg'
        className='w-full h-12'
        disabled={isVerifyPending || otpValue.length !== OTP_LENGTH}
        onClick={handleVerify}
      >
        {isVerifyPending ? t('login.verifying') : t('login.verify-button')}
      </Button>

      {/* Resend link */}
      <div className='text-center text-sm'>
        {resendCountdown > 0 ? (
          <span className='text-muted-foreground'>
            {t('login.resend-in', { seconds: String(resendCountdown) })}
          </span>
        ) : (
          <button
            type='button'
            onClick={handleResend}
            disabled={isRequestPending}
            className='text-primary hover:underline'
          >
            {t('login.resend-otp')}
          </button>
        )}
      </div>
    </div>
  );
}
