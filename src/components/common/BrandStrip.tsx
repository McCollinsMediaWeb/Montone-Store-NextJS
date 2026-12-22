import React from 'react';
import Link from 'next/link';
import { BRANDS } from '@/lib/data/storefront-config';

export function BrandStrip({ counts }: { counts?: Record<string, number> }) {
  return (
    <section className="s">
      <div className="wrap">
        <div className="sh">
          <div>
            <h2>Our brands</h2>
            <p>Montone&apos;s own range and the brands it distributes in the UAE.</p>
          </div>
        </div>
        <div className="brands">
          {Object.entries(BRANDS).map(([key, b]) => {
            const count = counts?.[key];
            return (
              <Link key={key} href={`/collections/brand-${key}`} className="brand" aria-label={b.name}>
                <span className="bl">
                  <img src={b.logo} alt={b.name} loading="lazy" />
                </span>
                <small>
                  {b.description}
                  {typeof count === 'number' ? ` · ${count} product${count === 1 ? '' : 's'}` : ''}
                </small>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
