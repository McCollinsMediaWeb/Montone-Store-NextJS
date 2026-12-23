'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/shopify/types';
import { IconSearch } from '@/components/common/Icons';
import { useStore } from '@/components/common/StoreProvider';
import { ProductCard } from '@/components/product/ProductCard';
import { WA_DISPLAY, waLink } from '@/lib/utils/format';

const POPULAR_SEARCHES = ['Vanilla syrup', 'Beetroot powder', 'Pistachio', 'Açai', 'Oat milk'];

export function SearchView({ bestsellers }: { bestsellers: Product[] }) {
  const { isTrade } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const json = (await res.json()) as { products?: Product[] };
          setResults(Array.isArray(json.products) ? json.products : []);
        }
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setResults([]);
        }
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  const trimmed = query.trim();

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

      <div style={{ display: 'grid', gap: 22 }}>
        <div className="sb" style={{ maxWidth: 680 }}>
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
              <button key={q} type="button" className="chip" onClick={() => setQuery(q)}>
                {q}
              </button>
            ))}
          </div>
        </div>

        {!trimmed ? (
          bestsellers.length > 0 ? (
            <section style={{ marginTop: 8 }}>
              <div className="sh">
                <div><h2>Bestsellers</h2></div>
              </div>
              <div className="grid">
                {bestsellers.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          ) : null
        ) : loading ? (
          <p className="muted">Searching for “{trimmed}”…</p>
        ) : results.length > 0 ? (
          <section>
            <div className="sh">
              <div>
                <h2>
                  {results.length} result{results.length === 1 ? '' : 's'} for “{trimmed}”
                </h2>
              </div>
            </div>
            <div className="grid">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ) : (
          <div className="noresult">
            <b>No match for “{trimmed}”</b>
            <p className="muted" style={{ margin: '6px 0 0' }}>
              Ask us on{' '}
              <a className="link" href={waLink(`Hello Montone, I am looking for: ${trimmed}`)} target="_blank" rel="noopener noreferrer">
                WhatsApp {WA_DISPLAY}
              </a>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
