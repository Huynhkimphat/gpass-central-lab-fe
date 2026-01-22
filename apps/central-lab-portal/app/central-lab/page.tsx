import { redirect } from 'next/navigation';

import { getCurrentUser } from './actions/auth';

export default async function CentralLabPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/central-lab/login');
  }

  redirect('/central-lab/application');
}
