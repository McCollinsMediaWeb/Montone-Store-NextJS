import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
      },
      {
        protocol: 'https',
        hostname: 'montone.ae',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/pages/aboutus',
        destination: '/pages/our-story',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
