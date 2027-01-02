import { NextResponse, type NextRequest } from 'next/server';

/**
 * Trilingual routing (phase 2): canonical URLs are /ja /zh /en prefixed.
 * - Legacy account/sharing routes redirect to content equivalents, with or
 *   without a locale prefix (/login and /ja/login both land on checklists).
 * - Unprefixed content URLs (old bookmarks/shared links): default 308 to
 *   /ja/... (permanent, SEO weight moves). When the visitor has a stored
 *   zh/en preference (cookie) or, for the root path, an Accept-Language
 *   preference, use 307 instead — a cached 308 would freeze that visitor's
 *   language negotiation for the URL forever.
 * - The URL fragment (#item-<id>) is never sent to the server; browsers
 *   reapply it after a redirect whose Location has no fragment.
 * - Unknown paths pass through to 404 (not bulk-redirected into /ja).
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
  '/articles',
  '/manual',
  '/settings',
  '/privacy',
  '/terms',
  '/tokusho',
  '/ops',
];

function legacyTarget(pathname: string): string | null {
  return (
    LEGACY_REDIRECTS[pathname] ??
    (pathname === '/invite' ||
    pathname.startsWith('/invite/') ||
    pathname.startsWith('/auth/')
      ? '/'
      : null)
  );
}

function cookieLocale(request: NextRequest): string | null {
  const cookie = request.cookies.get('sprout-locale')?.value;
  return cookie && LOCALES.includes(cookie) ? cookie : null;
}

function acceptLanguageLocale(request: NextRequest): string | null {
  const header = request.headers.get('accept-language') ?? '';
  for (const part of header.split(',')) {
    const tag = part.trim().split(';')[0].toLowerCase();
    if (tag.startsWith('zh')) return 'zh';
    if (tag.startsWith('en')) return 'en';
    if (tag.startsWith('ja')) return 'ja';
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split('/')[1] ?? '';

  // Already locale-prefixed: only legacy routes need handling.
  if (LOCALES.includes(firstSegment)) {
    const rest = pathname.slice(firstSegment.length + 1) || '/';
    const legacy = legacyTarget(rest);
    if (!legacy) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = legacy === '/' ? `/${firstSegment}` : `/${firstSegment}${legacy}`;
    url.search = '';
    return NextResponse.redirect(url, 308);
  }

  const legacy = legacyTarget(pathname);
  const isContent =
    pathname === '/' ||
    CONTENT_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const targetPath = legacy ?? (isContent ? pathname : null);
  if (!targetPath) return NextResponse.next();

  const preferred =
    cookieLocale(request) ?? (pathname === '/' ? acceptLanguageLocale(request) : null);
  const locale = preferred ?? 'ja';
  const url = request.nextUrl.clone();
  url.pathname = targetPath === '/' ? `/${locale}` : `/${locale}${targetPath}`;
  if (legacy) url.search = '';
  // Permanent only for the canonical /ja move; preference-based redirects
  // must stay temporary so changing language preference keeps working.
  const status = locale === 'ja' && !preferred ? 308 : 307;
  const response = NextResponse.redirect(url, status);
  if (status === 307) response.headers.set('Vary', 'Cookie, Accept-Language');
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
