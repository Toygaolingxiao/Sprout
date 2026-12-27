import type { NextConfig } from "next";

/**
 * Security headers for every route.
 *
 * The CSP ships report-only first: it documents the intended policy
 * (self + Google AdSense/GA + Vercel Analytics) without risking a broken
 * page or lost ad/analytics traffic. Watch for violations, tighten, then
 * switch the header name to Content-Security-Policy to enforce.
 * 'unsafe-inline' stays in script/style because Next.js hydration and
 * AdSense inject inline code; frame-ancestors 'self' plus
 * X-Frame-Options block third-party iframing (clickjacking) today.
 */
const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.googleadservices.com https://*.doubleclick.net https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.googlesyndication.com https://*.doubleclick.net https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "frame-src https://*.googlesyndication.com https://*.doubleclick.net https://www.google.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  "worker-src 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Content-Security-Policy-Report-Only",
    value: contentSecurityPolicyReportOnly,
  },
];

const nextConfig: NextConfig = {
  experimental: {
    // [lang] is the root layout (correct SSR <html lang> per locale), so
    // unmatched URLs need the standalone global 404 document.
    globalNotFound: true,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
