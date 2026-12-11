import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Shared workspace packages ship TypeScript source, so Next.js compiles them with the app.
  transpilePackages: ['@hoigreen/ui', '@hoigreen/content'],
  // Let `next dev` serve its dev-only resources (HMR, overlays) when the site is opened from
  // another device on the local network; Next 16 blocks those cross-origin requests by default.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '*.local'],
  // The site used to be served under /en and /vi; keep old links working.
  async redirects() {
    return [
      { source: '/:locale(en|vi)', destination: '/', permanent: true },
      { source: '/:locale(en|vi)/:path*', destination: '/:path*', permanent: true },
      // Routes of the previous portfolio layout (hoigreen.cv redirects here with paths kept).
      { source: '/my-cv', destination: '/cv', permanent: true },
      { source: '/projects', destination: '/research', permanent: true },
      { source: '/contact', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
