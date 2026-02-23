import { NextRequest, NextResponse } from 'next/server';

import { NEXT_LOCALE } from './lib/constants';

export async function proxy(request: NextRequest) {
  const locale =
    request.cookies.get(NEXT_LOCALE)?.value ||
    request.headers.get('accept-language')?.split(',')[0].split('-')[0] ||
    'en';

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
