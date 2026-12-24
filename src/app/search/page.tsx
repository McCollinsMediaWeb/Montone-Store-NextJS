import React from 'react';
import type { Metadata } from 'next';
import { getAllProducts } from '@/lib/shopify/api';
import { HOME_BEST_HANDLES } from '@/lib/data/storefront-config';
import { SearchView } from '@/components/sections/SearchView';
import type { Product } from '@/lib/shopify/types';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Search | Montone',
  robots: { index: false, follow: false },
};

export default async function SearchPage() {
  const all = await getAllProducts();
  const byHandle = new Map(all.map((p) => [p.handle, p]));
  const bestsellers = HOME_BEST_HANDLES.slice(0, 4)
    .map((h) => byHandle.get(h))
    .filter((p): p is Product => Boolean(p));

  return <SearchView bestsellers={bestsellers} />;
}
