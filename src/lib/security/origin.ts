/**
 * Origin gate for first-party POST endpoints (feedback, error monitoring).
 *
 * Production accepts only the canonical production origin. The old Vercel
 * deployment domain is deliberately NOT allowed: feedback/monitoring from a
 * preview deployment will be rejected (403) instead of silently landing in
 * production data. Local development keeps working because localhost /
 * 127.0.0.1 origins (any port) are allowed whenever NODE_ENV is not
 * "production" (i.e. `next dev`); a production build never accepts them.
 */
const PRODUCTION_ORIGIN = 'https://sprout.sommeatlas.com';

function isAllowedOriginValue(origin: string): boolean {
  if (origin === PRODUCTION_ORIGIN) return true;
  if (process.env.NODE_ENV === 'production') return false;
  try {
    const url = new URL(origin);
    return (
      url.protocol === 'http:' &&
      (url.hostname === 'localhost' || url.hostname === '127.0.0.1')
    );
  } catch {
    return false;
  }
}

/** True when Origin (or, as a fallback, Referer) is an allowed origin. */
export function originAllowed(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin) return isAllowedOriginValue(origin);
  const referer = request.headers.get('referer');
  if (!referer) return false;
  try {
    return isAllowedOriginValue(new URL(referer).origin);
  } catch {
    return false;
  }
}
