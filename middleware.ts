import { NextResponse, type NextRequest } from 'next/server';
import { HOLDING } from '@/content/site.config';

// In holding mode only the home page is public; every other page redirects to it.
export function middleware(req: NextRequest) {
  if (HOLDING && req.nextUrl.pathname !== '/') {
    return NextResponse.redirect(new URL('/', req.url), 307);
  }
}

export const config = {
  // Skip Next.js internals and static files (images, fonts, icons).
  matcher: ['/((?!_next/|assets/|holding/|favicon|.*\\.[a-z0-9]+$).*)'],
};
