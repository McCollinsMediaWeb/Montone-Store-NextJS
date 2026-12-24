import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { getAllProducts } from '@/lib/shopify/api';
import { OrderPlanner } from '@/components/sections/OrderPlanner';
import { VenueTiles } from '@/components/common/VenueTiles';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Order planner | Montone',
  description: 'Work out how many cases to order from your daily orders and menu mix, then add them to your quote list.',
  robots: { index: false, follow: false },
};

export default async function OrderPlannerPage() {
  const products = await getAllProducts();
  return (
    <>
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/?view=trade">Home</Link>
          <span>/</span>
          <span>Order planner</span>
        </nav>
        <div className="lhead">
          <h1>Order planner</h1>
          <p className="muted">
            Work out how many cases to order from your daily orders and menu mix, then add them to your quote
            list.
          </p>
        </div>
        <OrderPlanner products={products} />
      </div>
      <section className="s">
        <div className="wrap">
          <div className="sh">
            <div>
              <h2>Starter ranges by venue</h2>
            </div>
          </div>
          <VenueTiles />
        </div>
      </section>
    </>
  );
}
