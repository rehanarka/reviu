import { NextResponse, type NextRequest } from "next/server";

import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

const DASHBOARD_PATH = "/dashboard";
const LOGIN_PATH = "/login";

/**
 * Optimistic auth check only. The authoritative check lives in the Data Access
 * Layer (`requireAdmin`) inside every dashboard page, server action, and route
 * handler, since Proxy is not a substitute for authorization.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthenticated = verifySessionToken(request.cookies.get(SESSION_COOKIE_NAME)?.value);
  const isDashboard = pathname === DASHBOARD_PATH || pathname.startsWith(`${DASHBOARD_PATH}/`);

  if (isDashboard && !isAuthenticated) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.nextUrl));
  }

  if (pathname === LOGIN_PATH && isAuthenticated) {
    return NextResponse.redirect(new URL(DASHBOARD_PATH, request.nextUrl));
  }

  return NextResponse.next();
}

// The matcher must use literal strings: Next.js parses it statically at build time.
export const config = {
  matcher: ["/dashboard", "/dashboard/:path*", "/login"],
};
