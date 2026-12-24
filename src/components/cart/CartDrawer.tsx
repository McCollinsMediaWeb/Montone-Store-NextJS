'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/cart/CartProvider';
import { useStore } from '@/components/common/StoreProvider';
import { IconClose, IconMinus, IconPlus } from '@/components/common/Icons';
import { formatMoney, waLink } from '@/lib/utils/format';
import { isValidPositivePrice } from '@/lib/utils/pricing';

export function CartDrawer() {
  const { isTrade } = useStore();
  const { cart, loading, mutating, error, drawerOpen, setDrawerOpen, updateItem, removeItem } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setDrawerOpen(false);
    }
    document.body.classList.add('scroll-lock');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('scroll-lock');
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen, setDrawerOpen]);

  // Never show retail cart drawer in Café/Trade mode
  if (!drawerOpen || isTrade) return null;

  const lines = cart?.lines || [];
  const subtotal = cart?.cost.subtotalAmount;

  return (
    <div className="layer">
      <div className="scrim" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer" role="dialog" aria-label="Cart">
        <div className="dh">
          <h3>Your Cart</h3>
          <button type="button" className="ib" onClick={() => setDrawerOpen(false)} aria-label="Close">
            <IconClose />
          </button>
        </div>

        <div className="db">
          {error ? (
            <p className="ferr" role="alert" style={{ margin: '0 0 12px' }}>
              {error}
            </p>
          ) : null}

          {loading ? (
            <div className="empty">
              <span>Loading your cart…</span>
            </div>
          ) : lines.length === 0 ? (
            <div className="empty">
              <span>Your cart is empty.</span>
              <Link className="btn sm" href="/collections/all" onClick={() => setDrawerOpen(false)}>
                Shop All Products
              </Link>
            </div>
          ) : (
            lines.map((line) => {
              const hasUnitPrice = isValidPositivePrice(line.merchandise.price.amount);
              const lineTotal = parseFloat(line.cost.totalAmount.amount) || 0;
              const currency = line.cost.totalAmount.currencyCode || 'AED';
              const imgUrl = line.merchandise.image?.url || '';
              return (
                <div key={line.id} className="line">
                  {imgUrl ? (
                    <img
                      src={imgUrl.startsWith('/assets/') ? imgUrl : `${imgUrl}${imgUrl.includes('?') ? '&' : '?'}width=160`}
                      alt={line.merchandise.product.title}
                    />
                  ) : (
                    <div style={{ width: 64, height: 64, background: '#f4f3ef', borderRadius: 10 }} />
                  )}
                  <div>
                    <Link
                      href={`/products/${line.merchandise.product.handle}`}
                      onClick={() => setDrawerOpen(false)}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                      <b>{line.merchandise.product.title}</b>
                    </Link>
                    {line.merchandise.title !== 'Default Title' ? (
                      <span className="muted" style={{ fontSize: 12.5 }}>{line.merchandise.title}</span>
                    ) : null}
                    <div className="r">
                      <span className="step">
                        <button
                          type="button"
                          disabled={mutating}
                          aria-label="Decrease"
                          onClick={() =>
                            line.quantity <= 1
                              ? removeItem(line.id)
                              : updateItem(line.id, line.quantity - 1)
                          }
                        >
                          <IconMinus />
                        </button>
                        <output>{line.quantity}</output>
                        <button
                          type="button"
                          disabled={mutating}
                          aria-label="Increase"
                          onClick={() => updateItem(line.id, line.quantity + 1)}
                        >
                          <IconPlus />
                        </button>
                      </span>
                      {hasUnitPrice ? (
                        <span className="price">{formatMoney(lineTotal, currency)}</span>
                      ) : (
                        <span className="soon">Price coming soon</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {lines.length > 0 ? (
          <div className="df">
            <div className="tot">
              <span>Subtotal</span>
              <b>
                {subtotal && parseFloat(subtotal.amount) > 0
                  ? formatMoney(subtotal.amount, subtotal.currencyCode)
                  : 'Price coming soon'}
              </b>
            </div>
            <p className="fine" style={{ margin: 0 }}>
              Delivery and any taxes are calculated at checkout.
            </p>
            {cart?.checkoutBlockedReason ? (
              <p className="ferr" role="alert" style={{ margin: 0 }}>
                {cart.checkoutBlockedReason}
              </p>
            ) : cart?.checkoutUrl ? (
              <a className="btn block" href={cart.checkoutUrl}>
                Checkout
              </a>
            ) : null}
            <Link
              className="link"
              href="/cart"
              onClick={() => setDrawerOpen(false)}
              style={{ textAlign: 'center', fontSize: 13 }}
            >
              View Full Cart
            </Link>
            <p className="fine" style={{ margin: 0, textAlign: 'center' }}>
              You&apos;ll pay on Montone&apos;s secure Shopify checkout. Questions?{' '}
              <a
                className="link"
                href={waLink('Hello Montone, I have a question about my order.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
