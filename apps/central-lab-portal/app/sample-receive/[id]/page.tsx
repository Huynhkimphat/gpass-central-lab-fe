import { Route } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { getApplicationById } from '@/app/(dashboard)/application/[id]/_lib/queries';
import { getCurrentUserWithError } from '@/utils/api.server';
import { serverTranslation } from '@/lib/locale.server';

import { SampleReceiveContent } from './_components/sample-receive-content';

interface SampleReceivePageProps {
  params: Promise<{ id: string }>;
}

export default async function SampleReceivePage({ params }: SampleReceivePageProps) {
  const { id } = await params;
  const { user, error } = await getCurrentUserWithError();
  const { t } = await serverTranslation();

  if (!user) {
    const callbackUrl = encodeURIComponent(`/sample-receive/${id}`);
    const loginUrl = error
      ? (`/auth/login?error=${error}&callbackUrl=${callbackUrl}` as Route)
      : (`/auth/login?callbackUrl=${callbackUrl}` as Route);
    redirect(loginUrl);
  }

  const application = await getApplicationById(id);

  if (!application?.data) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen p-4 text-center bg-background'>
        <div className='space-y-4'>
          <h1 className='text-2xl font-bold'>{t('features.sample_receive.not_found_title')}</h1>
          <p className='text-muted-foreground'>
            {t('features.sample_receive.not_found_desc', { id })}
          </p>
        </div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className='flex items-center justify-center min-h-screen bg-background'>
          <p className='text-lg font-medium'>{t('features.sample_receive.loading')}</p>
        </div>
      }
    >
      <SampleReceiveContent application={application.data} />
    </Suspense>
  );
}
