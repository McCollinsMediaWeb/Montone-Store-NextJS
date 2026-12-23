'use client';

import React from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/shopify/types';
import { useStore } from '@/components/common/StoreProvider';
import { useCart } from '@/components/cart/CartProvider';
import { IconMinus, IconPlus } from '@/components/common/Icons';
import { casesWord, formatMoney, packLabelFrom } from '@/lib/utils/format';

interface ProductCardProps {
  product: Product;
  forceTrade?: boolean;
}

export function getDisplayPrice(product: Product): { hasPrice: boolean; amount: number; currency: string; compareAt: number | null } {
  const minPrice = parseFloat(product.priceRange.minVariantPrice.amount);
  const currency = product.priceRange.minVariantPrice.currencyCode || 'AED';
  const compareRaw = product.compareAtPriceRange?.minVariantPrice.amount;
  const compareAt = compareRaw && parseFloat(compareRaw) > minPrice ? parseFloat(compareRaw) : null;
  return {
    hasPrice: Number.isFinite(minPrice) && minPrice > 0,
    amount: Number.isFinite(minPrice) ? minPrice : 0,
    currency,
    compareAt,
  };
}

export function ProductCard({ product, forceTrade = false }: ProductCardProps) {
  const { isTrade, quote, addQuoteItem, updateQuoteCases, showToast } = useStore();
  const { addItem, mutating: cartMutating } = useCart();
  const tradeMode = forceTrade || isTrade;
  const imgUrl = product.images[0]?.url || '';
  const href = tradeMode ? `/products/${product.handle}?view=trade` : `/products/${product.handle}`;
  const packLabel = packLabelFrom(product.sizeLabel, product.packNoun);
  const existingQuote = quote.find((q) => q.id === product.handle || q.id === product.id);
  const quoteCases = existingQuote?.cases || 0;
  const priceInfo = getDisplayPrice(product);
  const firstVariant = product.variants[0];
  const firstSku = firstVariant?.sku || '';
  const buyable = Boolean(priceInfo.hasPrice && firstVariant?.availableForSale && firstVariant.id);

  const metaParts = [
    product.sizeLabel,
    product.shelfLife && !product.shelfLife.startsWith('See') ? `${product.shelfLife} shelf life` : '',
  ].filter(Boolean);

  function handleAddQuote() {
    addQuoteItem(
      {
        id: product.handle,
        handle: product.handle,
        title: product.title,
        sku: firstSku,
        packLabel,
        imageUrl: imgUrl,
      },
      1,
    );
    showToast('Added to quote list');
  }

  return (
    <article className="card">
      <Link className="ph" href={href} aria-label={product.title}>
        {imgUrl ? (
          <img
            src={imgUrl.startsWith('/assets/') ? imgUrl : `${imgUrl}${imgUrl.includes('?') ? '&' : '?'}width=600`}
            alt={product.images[0]?.altText || product.title}
            loading="lazy"
            decoding="async"
          />
        ) : null}
        {product.origin ? <span className="org">Made in {product.origin}</span> : null}
      </Link>

      <Link className="nm" href={href}>
        {product.title}
      </Link>

      {tradeMode ? (
        <>
          <span className="meta">{packLabel}</span>
          {quoteCases > 0 ? (
            <div className="qin">
              <span className="step">
                <button
                  type="button"
                  aria-label="Decrease"
                  onClick={() => updateQuoteCases(existingQuote!.id, -1)}
                >
                  <IconMinus />
                </button>
                <output>
                  {quoteCases} <small>{casesWord(quoteCases)}</small>
                </output>
                <button
                  type="button"
                  aria-label="Increase"
                  onClick={() => updateQuoteCases(existingQuote!.id, 1)}
                >
                  <IconPlus />
                </button>
              </span>
            </div>
          ) : (
            <button type="button" className="qadd" onClick={handleAddQuote}>
              <IconPlus /> Add to quote
            </button>
          )}
        </>
      ) : (
        <>
          <span className="meta">{metaParts.join(' · ')}</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            {priceInfo.hasPrice ? (
              <span className="price">
                {formatMoney(priceInfo.amount, priceInfo.currency)}
              </span>
            ) : (
              <span className="soon">Price coming soon</span>
            )}
            {buyable ? (
              <button
                type="button"
                className="ib"
                style={{ width: 44, height: 44, border: '1px solid var(--line)' }}
                disabled={cartMutating}
                aria-label={`Add ${product.title} to cart`}
                onClick={() => addItem(firstVariant.id, 1)}
              >
                <IconPlus />
              </button>
            ) : null}
          </div>
        </>
      )}
    </article>
  );
}
