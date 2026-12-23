import React from 'react';
import { getAllProducts } from '@/lib/shopify/api';
import { HomeView } from '@/components/sections/HomeView';

export const revalidate = 300;

export default async function HomePage() {
  const products = await getAllProducts();
  return <HomeView products={products} />;
}
