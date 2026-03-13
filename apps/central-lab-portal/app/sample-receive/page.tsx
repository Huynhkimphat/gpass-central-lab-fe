import { Route } from 'next';
import Image from 'next/image';
import { redirect } from 'next/navigation';

import { getCurrentUserWithError } from '@/utils/api.server';
import { serverTranslation } from '@/lib/locale.server';

import { SettingsGroupButton } from '@/components/settings-group-button';

import { SampleSearchForm } from './_components/sample-search-form';

export default async function SampleReceivePage() {
  const { user } = await getCurrentUserWithError();
  const { t } = await serverTranslation();

  if (!user) {
    redirect('/auth/login?callbackUrl=/sample-receive' as Route);
  }

  return (
    <div className='relative min-h-screen flex flex-col'>
      {/* Settings Button */}
      <div className='absolute top-4 right-4 z-50'>
        <SettingsGroupButton />
      </div>

      {/* Background Section */}
      <div className='fixed inset-0 -z-10 bg-background flex justify-center overflow-hidden'>
        <div className='relative h-full w-full lg:w-[1200px] opacity-15'>
          <Image
            src='/central-lab/login_background.png'
            alt={t('common.background')}
            fill
            className='object-cover object-bottom blur-[1px]'
            priority
          />
          {/* Fading effects for desktop edges */}
          <div
            className='hidden lg:block absolute inset-0 pointer-events-none'
            style={{
              background:
                'linear-gradient(to right, var(--background) 0%, transparent 20%, transparent 80%, var(--background) 100%)',
            }}
          />
        </div>
      </div>

      <div className='container mx-auto py-10 px-4 flex-1 flex flex-col'>
        <SampleSearchForm />
      </div>
    </div>
  );
}
