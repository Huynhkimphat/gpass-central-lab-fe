import { NextRequest, NextResponse } from 'next/server';

import { NEXT_LOCALE, TOKEN_COOKIE_NAME } from './lib/constants';

const PUBLIC_PATHS = ['/application-detail', '/application/new'];

export async function proxy(request: NextRequest) {
  const locale =
    request.cookies.get(NEXT_LOCALE)?.value ||
    request.headers.get('accept-language')?.split(',')[0].split('-')[0] ||
    'en';

  const isPublicPath = PUBLIC_PATHS.some((path) =>
    request.nextUrl.pathname.includes(path)
  );

  if (isPublicPath) {
    return NextResponse.next();
  }

  const expiredTokenError =
    request.nextUrl.searchParams.get('error') === 'session_expired';
  const response = NextResponse.next();
  response.headers.set('x-locale', locale);
  const hasLogin = request.cookies.has(TOKEN_COOKIE_NAME) && !expiredTokenError;

  const path = request.nextUrl.pathname;

  const userAgent = request.headers.get('user-agent') || '';

  const isMobileOrTablet =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobi|Tablet/i.test(
      userAgent
    );

  const isLoginPage = path.includes('/auth/login');

  // 1. Unauthenticated users must log in
  if (!hasLogin) {
    if (!isLoginPage) {
      const url = request.nextUrl.clone();
      url.pathname = '/auth/login';
      return NextResponse.redirect(url);
    }
    return response;
  }

  // 2. Authenticated users should not be on the login page
  if (isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = isMobileOrTablet ? '/sample-receive' : '/';
    return NextResponse.redirect(url);
  }

  // 3. Authenticated mobile/tablet users are restricted to /sample-receive
  if (isMobileOrTablet && !path.startsWith('/sample-receive')) {
    const url = request.nextUrl.clone();
    url.pathname = '/sample-receive';
    return NextResponse.redirect(url);
  }

  // 4. All other authenticated requests proceed normally
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
