import { NextRequest, NextResponse } from 'next/server';

import { NEXT_LOCALE, TOKEN_COOKIE_NAME } from './lib/constants';

export async function proxy(request: NextRequest) {
  const locale =
    request.cookies.get(NEXT_LOCALE)?.value ||
    request.headers.get('accept-language')?.split(',')[0].split('-')[0] ||
    'en';

  const path = request.nextUrl.pathname;

  const userAgent = request.headers.get('user-agent') || '';

  const isMobileOrTablet =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobi|Tablet/i.test(
      userAgent
    );
  const hasLogin = request.cookies.has(TOKEN_COOKIE_NAME);

  if (isMobileOrTablet && hasLogin && !path.startsWith('/sample-receive')) {
    const url = request.nextUrl.clone();
    url.pathname = '/sample-receive';
    return NextResponse.redirect(url);
  }

  const response = NextResponse.next();
  response.headers.set('x-locale', locale);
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
