import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The site used to be served under /en and /vi; keep old links working.
  async redirects() {
    return [
      { source: '/:locale(en|vi)', destination: '/', permanent: true },
      { source: '/:locale(en|vi)/:path*', destination: '/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
