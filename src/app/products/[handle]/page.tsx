import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import { getAllProducts, getProductByHandle } from '@/lib/shopify/api';
import { ProductDetailView } from '@/components/sections/ProductDetailView';
import { ProductAPlus } from '@/components/product/ProductAPlus';

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(decodeURIComponent(handle));
  if (!product) return { title: 'Product not found | Montone' };
  return {
    title: `${product.title} | Montone`,
    description: product.description.slice(0, 160) || undefined,
    openGraph: product.images[0]?.url ? { images: [product.images[0].url] } : undefined,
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

  const related = all
    .filter(
      (p) =>
        p.handle !== product.handle &&
        (p.categoryKey === product.categoryKey ||
          ['montonecrunchy-pistachio-cream-30', 'milklab-oat-milk', 'montone-vanilla-syrup'].includes(p.handle)),
    )
    .slice(0, 5);

  return (
    <>
      <ProductDetailView product={product} related={related} />
      <ProductAPlus handle={product.handle} altPrefix={product.title} />
    </>
  );
}
