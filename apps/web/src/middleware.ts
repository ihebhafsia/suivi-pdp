import { NextResponse, type NextRequest } from 'next/server';

import { DEMO_SESSION_COOKIE, isDemoSession } from './lib/demo-session';

export function middleware(request: NextRequest) {
  const sessionValue = request.cookies.get(DEMO_SESSION_COOKIE)?.value;

  if (!isDemoSession(sessionValue)) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
