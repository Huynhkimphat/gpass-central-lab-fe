import { redirect } from 'next/navigation';

import { getCurrentUserOrNull } from './actions/auth';

export default async function RootPage() {
  const user = await getCurrentUserOrNull();
  if (!user) {
    redirect('/login');
  }

  redirect('/application');
}
