import { Route } from 'next';

import { RedirectPage } from '@/components/redirect-page';

export default async function AuthCallbackPage({
  searchParams,
}: PageProps<'/auth/callback'>) {
  const queryParams = await searchParams;
  const actionName = typeof queryParams.action === 'string' ? queryParams.action : null;

  let message = 'Redirecting...';
  let redirectTo: Route = '/';

  if (actionName === 'login') {
    message = 'Redirecting...';
    redirectTo = '/application';
  } else if (actionName === 'logout') {
    message = 'Logging out...';
    redirectTo = '/auth/login';
  }

  return <RedirectPage message={message} redirectTo={redirectTo} />;
}
