import { Route } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserWithError } from '@/utils/api.server';

import { SampleSearchForm } from './_components/sample-search-form';

export default async function SampleReceivePage() {
  const { user } = await getCurrentUserWithError();

  if (!user) {
    redirect('/auth/login?callbackUrl=/sample-receive' as Route);
  }

  return (
    <div className='container mx-auto py-10 px-4'>
      <SampleSearchForm />
    </div>
  );
}
