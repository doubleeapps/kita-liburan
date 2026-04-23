import createMiddleware from 'next-intl/middleware';
import {locales, defaultLocale} from './i18n/config';
import { NextRequest } from 'next/server';

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales,

  // Used when no locale matches
  defaultLocale
});

export function proxy(request: NextRequest) {
  console.log('Proxying request:', request.nextUrl.pathname);
  const response = intlMiddleware(request);
  console.log('Intl response status:', response?.status);
  return response;
}

export const config = {
  // Match all pathnames except for the ones starting with:
  // - api (API routes)
  // - _next (Next.js internals)
  // - _vercel (Vercel internals)
  // - favicon.ico, sitemap.xml (static files)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
