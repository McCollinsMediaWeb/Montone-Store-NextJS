import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://montone.ae';
const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

export default function robots(): MetadataRoute.Robots {
  // Keep preview/staging strictly noindex until explicitly approved for launch
  if (!ALLOW_INDEXING) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/cart',
        '/search',
        '/pages/request-a-quote',
        '/pages/order-planner',
        '/collections/venue-*',
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
