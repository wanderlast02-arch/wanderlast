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
        has: [{ type: 'host', value: 'experiences\\.galinibeach\\.com' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    return [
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
