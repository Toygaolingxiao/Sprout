import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // [lang] is the root layout (correct SSR <html lang> per locale), so
    // unmatched URLs need the standalone global 404 document.
    globalNotFound: true,
  },
};

export default nextConfig;
