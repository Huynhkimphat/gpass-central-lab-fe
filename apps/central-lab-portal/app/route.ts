import { Route } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserOrNull } from './actions/auth';

export async function GET() {
  const user = await getCurrentUserOrNull();

  if (!user) {
    redirect(`/central-lab/login` as Route);
  }
  redirect(`/central-lab/application` as Route);
}
