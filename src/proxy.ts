import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all internationalized pathnames except Next internals, API routes, and static files
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
