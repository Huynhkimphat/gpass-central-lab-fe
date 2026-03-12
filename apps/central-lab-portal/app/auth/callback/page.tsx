import { Route } from 'next';

import { isSuperAdmin } from '@/lib/auth-utils';
import { RedirectPage } from '@/components/layout/redirect-page';
import { getCurrentUserOrNull } from '@/utils/api.server';

export default async function AuthCallbackPage({
  searchParams,
}: PageProps<'/auth/callback'>) {
  const queryParams = await searchParams;
  const actionName = typeof queryParams.action === 'string' ? queryParams.action : null;
  const callbackUrl = typeof queryParams.callbackUrl === 'string' ? queryParams.callbackUrl : null;

  let message = 'Redirecting...';
  let redirectTo: Route = '/';

  if (actionName === 'login') {
    const user = await getCurrentUserOrNull();
    redirectTo = (callbackUrl as Route) || (isSuperAdmin(user) ? ('/overview' as Route) : ('/application' as Route));
  }

  if (actionName === 'logout') {
    message = 'Logging out...';
    redirectTo = '/auth/login' as Route;
  }

  return <RedirectPage message={message} redirectTo={redirectTo} />;
}
