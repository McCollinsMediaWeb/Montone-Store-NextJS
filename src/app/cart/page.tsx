import type { Metadata } from 'next';
import React from 'react';
import { CartShellView } from '@/components/sections/CartShellView';

export const metadata: Metadata = {
  title: 'Your cart | Montone',
};

export default function CartPage() {
  return <CartShellView />;
}
