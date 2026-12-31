import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import { getAllProducts, getProductByHandle } from '@/lib/shopify/api';
import { CATEGORY_MAP } from '@/lib/data/storefront-config';
import { resolvePrice } from '@/lib/utils/pricing';
import { ProductDetailView } from '@/components/sections/ProductDetailView';
import { ProductAPlus } from '@/components/product/ProductAPlus';

export const revalidate = 300;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://montone.ae';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const decoded = decodeURIComponent(handle);
  const product = await getProductByHandle(decoded);
  if (!product) return { title: 'Product not found | Montone' };
  return {
    title: `${product.title} | Montone`,
    description: product.description.slice(0, 160) || undefined,
    alternates: { canonical: `/products/${product.handle}` },
    openGraph: {
      title: `${product.title} | Montone`,
      description: product.description.slice(0, 160) || undefined,
      ...(product.images[0]?.url ? { images: [product.images[0].url] } : {}),
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const decoded = decodeURIComponent(handle);
  const [product, all] = await Promise.all([
    getProductByHandle(decoded),
    getAllProducts(),
  ]);

  if (!product) notFound();

  const priceInfo = resolvePrice(product, product.variants[0]);
  const catCfg = product.categoryKey ? CATEGORY_MAP[product.categoryKey] : undefined;
  const catName = catCfg?.name || 'Shop';
  const catPath = catCfg ? `/collections/${catCfg.key}` : '/collections/all';

  // Never emit fabricated/zero-price Offer structured data
  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    url: `${SITE_URL}/products/${product.handle}`,
    ...(product.description ? { description: product.description } : {}),
    ...(product.images.length ? { image: product.images.map((i) => i.url) } : {}),
    ...(product.variants[0]?.sku ? { sku: product.variants[0].sku } : {}),
    brand: { '@type': 'Brand', name: product.vendor || 'Montone' },
    ...(priceInfo.hasPrice
      ? {
          offers: {
            '@type': 'Offer',
            url: `${SITE_URL}/products/${product.handle}`,
            priceCurrency: priceInfo.currency,
            price: priceInfo.amount.toFixed(2),
            availability: product.availableForSale
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: catName, item: `${SITE_URL}${catPath}` },
      { '@type': 'ListItem', position: 3, name: product.title, item: `${SITE_URL}/products/${product.handle}` },
    ],
  };

  const productCatKeys = new Set(product.categoryKeys);
  const related = all
    .filter(
      (p) =>
        p.handle !== product.handle &&
        (p.categoryKeys.some((k) => productCatKeys.has(k)) ||
          ['montonecrunchy-pistachio-cream-30', 'milklab-oat-milk', 'montone-vanilla-syrup'].includes(p.handle)),
    )
    .slice(0, 5);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailView product={product} related={related} />
      <ProductAPlus handle={product.handle} altPrefix={product.title} />
    </>
  );
}
