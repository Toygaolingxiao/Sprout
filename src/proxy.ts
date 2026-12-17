import { NextResponse, type NextRequest } from 'next/server';

/**
 * Trilingual routing (phase 2): canonical URLs are /ja /zh /en prefixed.
 * - Legacy account/sharing routes 308 to their content equivalents.
 * - Unprefixed content URLs (old bookmarks/shared links) 308 to the same
 *   path under the visitor's stored locale, defaulting to /ja. The URL
 *   fragment (#item-<id>) is never sent to the server; browsers reapply it
 *   after a redirect whose Location has no fragment, so item anchors hold.
 * - Already-prefixed and unknown paths pass through (unknown first segments
 *   404 via the [lang] layout).
 */
const LOCALES = ['ja', 'zh', 'en'];
const LEGACY_REDIRECTS: Record<string, string> = {
  '/login': '/checklists',
  '/signup': '/checklists',
  '/reset-password': '/checklists',
  '/dashboard': '/',
  '/family': '/checklists',
  '/settings/profile': '/settings',
};
const CONTENT_PREFIXES = [
  '/checklists',
  '/months',
  '/topics',
  '/manual',
  '/settings',
  '/privacy',
  '/terms',
  '/tokusho',
];

function preferredLocale(request: NextRequest): string {
  const cookie = request.cookies.get('sprout-locale')?.value;
  return cookie && LOCALES.includes(cookie) ? cookie : 'ja';
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split('/')[1] ?? '';
  if (LOCALES.includes(firstSegment)) return NextResponse.next();

  const legacy =
    LEGACY_REDIRECTS[pathname] ??
    (pathname === '/invite' || pathname.startsWith('/invite/') || pathname.startsWith('/auth/')
      ? '/'
      : null);
  const isContent =
    pathname === '/' ||
    CONTENT_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const targetPath = legacy ?? (isContent ? pathname : null);
  if (!targetPath) return NextResponse.next();

  const locale = preferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = targetPath === '/' ? `/${locale}` : `/${locale}${targetPath}`;
  if (legacy) url.search = '';
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
