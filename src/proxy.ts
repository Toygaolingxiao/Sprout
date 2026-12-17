import { NextResponse, type NextRequest } from 'next/server';

/**
 * Content-first redesign: no login wall, no Supabase session check.
 * Legacy account/sharing routes redirect to their content equivalents so
 * old bookmarks and shared links keep working. The old page code remains
 * in the repo (reversible) but is unreachable.
 */
const LEGACY_REDIRECTS: Record<string, string> = {
  '/login': '/checklists',
  '/signup': '/checklists',
  '/reset-password': '/checklists',
  '/dashboard': '/',
  '/family': '/checklists',
  '/settings/profile': '/settings',
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const target =
    LEGACY_REDIRECTS[pathname] ??
    (pathname.startsWith('/invite/') || pathname === '/invite'
      ? '/'
      : pathname.startsWith('/auth/')
        ? '/'
        : null);

  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    url.search = '';
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/login',
    '/signup',
    '/reset-password',
    '/dashboard',
    '/family',
    '/settings/profile',
    '/invite/:path*',
    '/auth/:path*',
  ],
};
