import type { MetadataRoute } from 'next';
import { getAllProducts } from '@/lib/shopify/api';
import { BRANDS, CATEGORIES, PURPOSES } from '@/lib/data/storefront-config';
import { RECIPES } from '@/lib/data/recipes';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://montone.ae';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/collections/all`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/recipes`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/pages/our-story`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/pages/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  // Public B2C collections only (exclude B2B venue-* routes)
  const collectionRoutes: MetadataRoute.Sitemap = [
    ...CATEGORIES.map((c) => `${SITE_URL}/collections/${c.key}`),
    ...PURPOSES.map((p) => `${SITE_URL}/collections/for-${p.key}`),
    ...Object.keys(BRANDS).map((b) => `${SITE_URL}/collections/brand-${b}`),
  ].map((url) => ({ url, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 }));

  const recipeRoutes: MetadataRoute.Sitemap = RECIPES.map((r) => ({
    url: `${SITE_URL}/recipes/${r.h}`,
    lastModified: r.pub ? new Date(r.pub) : now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const products = await getAllProducts();
  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/products/${p.handle}`,
    lastModified: now,
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes, ...recipeRoutes];
}
