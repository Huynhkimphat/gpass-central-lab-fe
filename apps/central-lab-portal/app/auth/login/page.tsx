import Image from 'next/image';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { loginWithOtp } from '@/lib/flags';
import { serverTranslation } from '@/lib/locale.server';
import type { AuthErrorCode } from '@/utils/api.server';

import LoginWithEmailOTP from './_components/login-email-otp';
import LoginWithPassword from './_components/login-email-password';

type SearchParams = Promise<{
  error?: AuthErrorCode;
  callbackUrl?: string;
}>;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { t } = await serverTranslation();
  const { error, callbackUrl } = await searchParams;
  const isOtpEnabled = await loginWithOtp();

  return (
    <div className='flex min-h-screen'>
      {/* Left side - Background image (3/10) */}
      <div className='hidden lg:flex lg:w-5/10 relative'>
        <Image
          src='/central-lab/login_background.png'
          alt='Login background'
          fill
          sizes='(max-width: 1024px) 100vw, 50vw'
          className='object-cover object-bottom'
          priority
        />
      </div>

      {/* Right side - Login form (7/10) */}
      <div className='w-full lg:w-5/10 flex flex-col items-center justify-center bg-sidebar-accent p-8 lg:p-16'>
        {/* Form centered */}
        <div className='w-full max-w-md'>
          <div className='flex items-center gap-4 mb-1'>
            <Image
              src='/central-lab/central-lab-logo.png'
              alt='Central Lab logo'
              width={80}
              height={80}
              preload
            />
            <div>
              <h1 className='text-2xl font-bold'>{t('login.title')}</h1>
              <p className='text-muted-foreground mt-1'>{t('login.description')}</p>
            </div>
          </div>
          <div className='mb-8' />

          {error && (
            <Alert variant='destructive' className='mb-4'>
              <AlertDescription>{t(`login.errors.${error}`)}</AlertDescription>
            </Alert>
          )}

          {isOtpEnabled ? (
            <LoginWithEmailOTP callbackUrl={callbackUrl} />
          ) : (
            <LoginWithPassword callbackUrl={callbackUrl} />
          )}
        </div>
      </div>
    </div>
  );
}
