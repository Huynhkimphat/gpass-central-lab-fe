import { redirect } from 'next/navigation';

import { getCurrentUser } from './actions/auth';

export default async function RootPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  redirect('/application');
}
