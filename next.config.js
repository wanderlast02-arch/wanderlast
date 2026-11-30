/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'wanderlast-five\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/thailand',
        destination: '/destinations/thailand',
        permanent: true,
      },
      {
        source: '/destination/:slug*',
        destination: '/destinations/:slug*',
        permanent: true,
      },
      {
        source: '/experience/:slug*',
        destination: '/experiences/:slug*',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
