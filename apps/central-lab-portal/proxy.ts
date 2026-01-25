import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { getAuthToken } from './lib/auth';
import { getConfig } from './lib/config';

export async function proxy(request: NextRequest) {
  const credentials = await getAuthToken();
  const { pathname } = request.nextUrl;

  const { basePath } = getConfig();

  // If not authenticated and trying to access protected routes, redirect to login
  if (!credentials && pathname !== '/login') {
    return NextResponse.redirect(new URL(`${basePath}/login`, request.url));
  }

  // If authenticated and trying to access login, redirect to dashboard
  if (credentials && pathname === '/login') {
    return NextResponse.redirect(new URL(`${basePath}/application`, request.url));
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
