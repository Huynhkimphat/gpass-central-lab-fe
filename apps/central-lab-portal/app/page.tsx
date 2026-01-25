import { Route } from 'next';
import { redirect } from 'next/navigation';

import { getConfig } from '@/lib/config';

import { getCurrentUserOrNull } from './actions/auth';

export default async function RootPage() {
  const user = await getCurrentUserOrNull();
  const config = getConfig();
  if (!user) {
    redirect(`/login` as Route);
  }

  redirect(`/application` as Route);
}
