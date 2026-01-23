import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getAuthToken } from './lib/auth';
import { getConfig } from './lib/config';

export async function proxy(request: NextRequest) {
  const credentials = await getAuthToken();
  const { pathname } = request.nextUrl;

  const { basePath } = getConfig();

  if (!credentials && pathname.startsWith(basePath)) {
    return NextResponse.redirect(new URL(`${basePath}/login`, request.url));
  }

  if (credentials && pathname === `${basePath}/login`) {
    return NextResponse.redirect(new URL(basePath, request.url));
  }

  return NextResponse.next();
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
