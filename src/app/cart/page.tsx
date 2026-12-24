import type { Metadata } from 'next';
import React from 'react';
import { CartPageView } from '@/components/sections/CartPageView';

export const metadata: Metadata = {
  title: 'Your cart | Montone',
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartPageView />;
}
