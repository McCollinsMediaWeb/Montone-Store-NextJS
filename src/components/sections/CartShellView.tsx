'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/components/common/StoreProvider';
import { waLink } from '@/lib/utils/format';

export function CartShellView() {
  const { isTrade } = useStore();

  if (isTrade) {
    return (
      <div className="wrap">
        <div className="panel" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <h1>Café quote list</h1>
          <p className="muted" style={{ margin: 0, maxWidth: '46ch' }}>
            In café view, products are added by the case to your quote list rather than a retail cart.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link className="btn" href="/pages/request-a-quote">Open quote list</Link>
            <Link className="btn ghost" href="/pages/order-planner">Order planner</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <div className="panel" style={{ textAlign: 'center', justifyItems: 'center' }}>
        <h1>Your cart</h1>
        <p className="muted" style={{ margin: 0, maxWidth: '48ch' }}>
          The Shopify-backed cart (persistent cart ID, add/remove/update quantities, totals and Shopify
          checkout redirect) will be connected in Phase 5.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link className="btn" href="/collections/all">Browse products</Link>
          <a
            className="btn ghost"
            href={waLink('Hello Montone, I have a question about my order.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
