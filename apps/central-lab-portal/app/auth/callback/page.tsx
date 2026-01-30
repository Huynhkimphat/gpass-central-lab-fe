import { Route } from 'next';

import { RedirectPage } from '@/components/redirect-page';

export default async function AuthCallbackPage({
  searchParams,
}: PageProps<'/auth/callback'>) {
  const queryParams = await searchParams;
  const actionName = typeof queryParams.action === 'string' ? queryParams.action : null;
  const isSuperAdmin = queryParams.is_super_admin === '1';

  let message = 'Redirecting...';
  let redirectTo: Route = '/';

  if (isSuperAdmin && actionName === 'login') {
    redirectTo = '/overview';
  }

  if (actionName === 'login' && !isSuperAdmin) {
    redirectTo = '/application';
  } else if (actionName === 'logout') {
    message = 'Logging out...';
    redirectTo = '/auth/login';
  }

  return <RedirectPage message={message} redirectTo={redirectTo} />;
}
