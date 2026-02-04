import Image from 'next/image';

import { serverTranslation } from '@/lib/i18n';

import LoginWithEmail from './_components/login-email';

export default async function LoginPage() {
  const { t } = await serverTranslation();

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
      <div className='w-full lg:w-5/10 flex flex-col items-center justify-center bg-white dark:bg-gray-900 p-8 lg:p-16'>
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

          <LoginWithEmail />
        </div>
      </div>
    </div>
  );
}
