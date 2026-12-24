'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/shopify/types';
import { useStore } from '@/components/common/StoreProvider';
import { useCart } from '@/components/cart/CartProvider';
import { IconCheck, IconMinus, IconPlus } from '@/components/common/Icons';
import { casesWord, formatMoney, packLabelFrom } from '@/lib/utils/format';
import { resolvePrice } from '@/lib/utils/pricing';

interface ProductCardProps {
  product: Product;
  forceTrade?: boolean;
}

type AddState = 'idle' | 'loading' | 'added' | 'error';

export function ProductCard({ product, forceTrade = false }: ProductCardProps) {
  const { isTrade, quote, addQuoteItem, updateQuoteCases, showToast } = useStore();
  const { addItem, mutating: cartMutating } = useCart();
  const [addState, setAddState] = useState<AddState>('idle');
  const resetTimerRef = useRef<number | null>(null);

  const tradeMode = forceTrade || isTrade;
  const imgUrl = product.images[0]?.url || '';
  const href = tradeMode ? `/products/${product.handle}?view=trade` : `/products/${product.handle}`;
  const packLabel = packLabelFrom(product.sizeLabel, product.packNoun);
  const existingQuote = quote.find((q) => q.id === product.handle || q.id === product.id);
  const quoteCases = existingQuote?.cases || 0;
  const firstVariant = product.variants[0];
  const priceInfo = resolvePrice(product, firstVariant);
  const firstSku = firstVariant?.sku || '';
  const buyable = Boolean(priceInfo.hasPrice && firstVariant?.availableForSale && firstVariant.id);

  const metaParts = [
    product.sizeLabel,
    product.shelfLife && !product.shelfLife.startsWith('See') ? `${product.shelfLife} shelf life` : '',
  ].filter(Boolean);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function scheduleReset(delayMs: number) {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setAddState('idle');
      resetTimerRef.current = null;
    }, delayMs);
  }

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

  async function handleAddToCart() {
    if (!buyable || !firstVariant?.id || addState === 'loading' || cartMutating) return;
    setAddState('loading');
    const ok = await addItem(firstVariant.id, 1);
    if (ok) {
      setAddState('added');
      scheduleReset(1600);
    } else {
      setAddState('error');
      showToast('Could not add item to cart');
      scheduleReset(1800);
    }
  }

  return (
    <article className="card pcard">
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

      <div className="pcard-body">
        <Link className="nm" href={href}>
          {product.title}
        </Link>

        {tradeMode ? (
          <>
            <span className="meta">{packLabel}</span>
            <div className="pcard-trade-foot">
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
            </div>
          </>
        ) : (
          <>
            <span className="meta">{metaParts.join(' · ')}</span>
            <div className="card-foot">
              {priceInfo.hasPrice ? (
                <span className="price pcard-price">
                  {formatMoney(priceInfo.amount, priceInfo.currency)}
                </span>
              ) : (
                <span className="soon">Price coming soon</span>
              )}
              {buyable ? (
                <button
                  type="button"
                  className={`pcard-atc is-${addState}`}
                  disabled={addState === 'loading' || cartMutating}
                  aria-busy={addState === 'loading'}
                  aria-live="polite"
                  aria-label={
                    addState === 'added'
                      ? `${product.title} added to cart`
                      : addState === 'loading'
                        ? `Adding ${product.title} to cart`
                        : addState === 'error'
                          ? `Failed to add ${product.title} to cart`
                          : `Add ${product.title} to cart`
                  }
                  onClick={handleAddToCart}
                >
                  {addState === 'loading' ? (
                    <span className="pcard-spin" aria-hidden="true" />
                  ) : addState === 'added' ? (
                    <>
                      <IconCheck className="pcard-check" aria-hidden="true" />
                      <span className="pcard-atc-lbl">Added</span>
                    </>
                  ) : (
                    <IconPlus aria-hidden="true" />
                  )}
                </button>
              ) : null}
            </div>
          </>
        )}
      </div>
    </article>
  );
}
