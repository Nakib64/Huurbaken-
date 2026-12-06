import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname === '/icon' ||
    pathname === '/apple-icon' ||
    pathname.endsWith('/opengraph-image') ||
    pathname.endsWith('/twitter-image')
  ) {
    return NextResponse.next();
  }
  return intlMiddleware(request);
}

export const config = {
  // Match all internationalized pathnames except Next internals, API routes, generated app icons, and static files
  matcher: ['/((?!api|_next|_vercel|icon|apple-icon|.*\\..*).*)'],
};
