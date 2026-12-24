import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import {
  BRANDS,
  CATEGORIES,
  CATEGORY_MAP,
  PURPOSES,
  PURPOSE_MAP,
  VENUES,
  VENUE_MAP,
} from '@/lib/data/storefront-config';
import { getAllProducts, getStorefrontCollectionProducts } from '@/lib/shopify/api';
import { CollectionView, type CollectionKind } from '@/components/sections/CollectionView';

export const revalidate = 300;

function resolveCollection(handle: string): { kind: CollectionKind; value: string; title: string } | null {
  if (handle === 'all') return { kind: 'all', value: 'all', title: 'All products' };
  if (handle.startsWith('for-')) {
    const key = handle.slice(4);
    if (PURPOSE_MAP[key]) return { kind: 'purpose', value: key, title: PURPOSE_MAP[key].name };
  }
  if (handle.startsWith('brand-')) {
    const key = handle.slice(6);
    if (BRANDS[key]) return { kind: 'brand', value: key, title: BRANDS[key].name };
  }
  if (handle.startsWith('venue-')) {
    const key = handle.slice(6);
    if (VENUE_MAP[key]) return { kind: 'venue', value: key, title: `For ${VENUE_MAP[key].name.toLowerCase()}` };
  }
  if (CATEGORY_MAP[handle]) {
    return { kind: 'cat', value: handle, title: CATEGORY_MAP[handle].name };
  }
  return null;
}

export function generateStaticParams() {
  return [
    { handle: 'all' },
    ...CATEGORIES.map((c) => ({ handle: c.key })),
    ...PURPOSES.map((p) => ({ handle: `for-${p.key}` })),
    ...Object.keys(BRANDS).map((b) => ({ handle: `brand-${b}` })),
    ...VENUES.map((v) => ({ handle: `venue-${v.key}` })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const resolved = resolveCollection(decodeURIComponent(handle));
  if (!resolved) return { title: 'Collection not found | Montone' };
  return {
    title: `${resolved.title} | Montone`,
    alternates: { canonical: `/collections/${handle}` },
    ...(resolved.kind === 'venue' ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const resolved = resolveCollection(decodeURIComponent(handle));
  if (!resolved) notFound();

  const [products, allProducts] = await Promise.all([
    getStorefrontCollectionProducts(resolved.kind, resolved.value),
    resolved.kind === 'venue' ? getAllProducts() : Promise.resolve(undefined),
  ]);

  return (
    <CollectionView
      kind={resolved.kind}
      value={resolved.value}
      products={products}
      allProducts={allProducts}
    />
  );
}
