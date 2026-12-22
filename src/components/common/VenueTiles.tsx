import React from 'react';
import Link from 'next/link';
import { VENUES } from '@/lib/data/storefront-config';

export function VenueTiles() {
  return (
    <div className="venues">
      {VENUES.map((v) => (
        <Link key={v.key} href={`/collections/venue-${v.key}`} className="venue">
          <span className="vi">
            <img src={v.image} alt={v.name} loading="lazy" decoding="async" />
          </span>
          <span className="vt">
            <b>{v.name}</b>
            <span>{v.description}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
