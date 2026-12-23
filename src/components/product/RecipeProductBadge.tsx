import React from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/shopify/types';
import { shortTitle } from '@/lib/utils/format';

export function RecipeProductBadge({ product }: { product: Product }) {
  const imgUrl = product.images[0]?.url || '';
  return (
    <Link className="rp-prod" href={`/products/${product.handle}`}>
      <span className="rp-pi">
        {imgUrl ? (
          <img
            src={imgUrl.startsWith('/assets/') ? imgUrl : `${imgUrl}${imgUrl.includes('?') ? '&' : '?'}width=300`}
            alt={product.title}
          />
        ) : null}
      </span>
      <span className="rp-pt">
        <small>Made with</small>
        <b>{shortTitle(product.title)}</b>
        <em>View product</em>
      </span>
    </Link>
  );
}
