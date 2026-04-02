import { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';

const intlMiddleware = createMiddleware({
  locales: ['en', 'ko'],
  defaultLocale: 'en'
});

export default function middleware(request: NextRequest) {
  console.log(`Middleware running for: ${request.nextUrl.pathname}`);
  return intlMiddleware(request);
}

export const config = {
  matcher: ['/', '/(en|ko)/:path*']
};
