'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { IconSearch } from '@/components/common/Icons';
import { useStore } from '@/components/common/StoreProvider';
import { WA_DISPLAY, waLink } from '@/lib/utils/format';

const POPULAR_SEARCHES = ['Vanilla syrup', 'Beetroot powder', 'Pistachio', 'Açai', 'Oat milk'];

export function SearchShellView() {
  const { isTrade } = useStore();
  const [query, setQuery] = useState('');

  return (
    <div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href={isTrade ? '/?view=trade' : '/'}>Home</Link>
        <span>/</span>
        <span>Search</span>
      </nav>
      <div className="lhead">
        <h1>Search</h1>
        <p className="muted">Find syrups, fruit pulps, sweet creams, açai and barista milks.</p>
      </div>

      <div style={{ display: 'grid', gap: 18, maxWidth: 680 }}>
        <div className="sb">
          <IconSearch width={20} height={20} />
          <input
            type="search"
            placeholder="Search syrups, pulps, creams…"
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div>
          <span className="muted" style={{ fontSize: 12.5 }}>Popular searches</span>
          <div className="chips" style={{ flexWrap: 'wrap', marginTop: 8 }}>
            {POPULAR_SEARCHES.map((q) => (
              <button
                key={q}
                type="button"
                className="chip"
                onClick={() => setQuery(q)}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="noresult">
          <b>
            {query.trim()
              ? `Live search for “${query.trim()}” connects in Phase 4`
              : 'Live Shopify search connects in Phase 4'}
          </b>
          <p className="muted" style={{ margin: '6px 0 0', maxWidth: '50ch' }}>
            Once the Shopify Storefront API is configured, search results will load live. Need help finding
            a product right now?{' '}
            <a className="link" href={waLink(`Hello Montone, I am looking for: ${query || 'a product'}`)} target="_blank" rel="noopener noreferrer">
              WhatsApp {WA_DISPLAY}
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
