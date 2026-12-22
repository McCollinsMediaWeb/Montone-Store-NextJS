import type { Metadata } from 'next';
import React from 'react';
import { ProductShellView } from '@/components/sections/ProductShellView';
import { ProductAPlus } from '@/components/product/ProductAPlus';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const title = handle
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  return { title: `${title} | Montone` };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const decoded = decodeURIComponent(handle);

  return (
    <>
      <ProductShellView handle={decoded} />
      <ProductAPlus handle={decoded} />
    </>
  );
}
