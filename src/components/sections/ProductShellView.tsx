'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/components/common/StoreProvider';
import { IconChat } from '@/components/common/Icons';
import { waLink } from '@/lib/utils/format';

export function ProductShellView({ handle }: { handle: string }) {
  const { isTrade } = useStore();
  const displayName = handle
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const faqs = isTrade
    ? [
        ['Why aren’t prices shown?', 'Trade prices depend on your volumes and delivery schedule, so Montone prices each business separately. Send your list and you’ll get prices within one working day.'],
        ['Do I need an account?', 'No. Send your quote request with your business name and a contact number.'],
        ['Can I mix products?', 'Yes. Cases are single-product, and you can mix any products in one quote.'],
      ]
    : [
        ['Do you deliver outside Dubai?', 'Yes, Montone delivers across the UAE. Delivery days are shown at checkout.'],
        ['Can I buy in bulk for my café?', 'Yes. Switch to “For your café” at the top of the page, add products by the case and send the list. Montone replies with prices for your business.'],
      ];

  return (
    <>
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href={isTrade ? '/?view=trade' : '/'}>Home</Link>
          <span>/</span>
          <Link href={isTrade ? '/collections/all?view=trade' : '/collections/all'}>
            {isTrade ? 'Catalogue' : 'Shop'}
          </Link>
          <span>/</span>
          <span>{displayName}</span>
        </nav>

        <div className="pdp">
          <div className="gal">
            <div
              className="main"
              style={{
                display: 'grid',
                placeItems: 'center',
                minHeight: 360,
                padding: 24,
                textAlign: 'center',
                border: '1px solid var(--line)',
                borderRadius: 16,
              }}
            >
              <span className="muted" style={{ fontSize: 14 }}>
                Product gallery and zoom lightbox connect to live Shopify images in Phase 4.
              </span>
            </div>
          </div>

          <div className="info">
            <h1>{displayName}</h1>
            <div className="qnote">
              Live Shopify product data (description, variants, prices, availability and images) connects in
              Phase 4. No mock product data is shown here.
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                className="btn wa"
                href={waLink(`Hello Montone, I have a question about ${displayName}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconChat /> Ask on WhatsApp
              </a>
              <Link className="btn ghost" href={isTrade ? '/collections/all?view=trade' : '/collections/all'}>
                Back to {isTrade ? 'catalogue' : 'shop'}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="s" style={{ paddingTop: 24 }}>
        <div className="wrap two">
          <div>
            <details className="acc" open>
              <summary>Ingredients and allergens</summary>
              <div className="bd">
                Ingredients and allergens are printed on the pack. Ask us on WhatsApp for the full spec
                sheet.
              </div>
            </details>
            <details className="acc">
              <summary>Storage</summary>
              <div className="bd">
                Store in a cool, dry place away from sunlight. Refrigerate after opening.
              </div>
            </details>
            <details className="acc">
              <summary>Delivery</summary>
              <div className="bd">
                {isTrade
                  ? 'Delivered across the UAE. Delivery days are confirmed with your quote.'
                  : 'Delivered across the UAE. See the shipping policy on montone.ae for delivery times and costs.'}
              </div>
            </details>
          </div>
          <div>
            <h2 style={{ fontSize: 26, marginBottom: 10 }}>Questions</h2>
            {faqs.map(([q, a]) => (
              <details key={q} className="acc">
                <summary>{q}</summary>
                <div className="bd">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
