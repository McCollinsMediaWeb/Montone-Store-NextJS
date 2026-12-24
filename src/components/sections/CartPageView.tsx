'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/components/cart/CartProvider';
import { useStore } from '@/components/common/StoreProvider';
import { IconMinus, IconPlus } from '@/components/common/Icons';
import { formatMoney, waLink } from '@/lib/utils/format';
import { isValidPositivePrice } from '@/lib/utils/pricing';

export function CartPageView() {
  const { isTrade } = useStore();
  const { cart, loading, mutating, error, updateItem, removeItem } = useCart();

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

  if (loading) {
    return (
      <div className="wrap">
        <div className="panel" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <h1>Your cart</h1>
          <p className="muted" style={{ margin: 0 }}>Loading your cart…</p>
        </div>
      </div>
    );
  }

  const lines = cart?.lines || [];

  if (lines.length === 0) {
    return (
      <div className="wrap">
        <div className="panel" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <h1>Your cart</h1>
          {error ? <p className="ferr" role="alert" style={{ margin: 0 }}>{error}</p> : null}
          <p className="muted" style={{ margin: 0, maxWidth: '48ch' }}>
            Your cart is empty. Browse our syrups, fruit pulps, sweet creams, açai and barista milks.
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

  const subtotal = cart?.cost.subtotalAmount;

  return (
    <div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Your cart</span>
      </nav>
      <div className="lhead">
        <h1>Your cart</h1>
        <p className="muted">
          {cart?.totalQuantity} item{cart?.totalQuantity === 1 ? '' : 's'} in your cart
        </p>
      </div>

      {error ? (
        <p className="ferr" role="alert" style={{ marginBottom: 16 }}>
          {error}
        </p>
      ) : null}

      <div className="qgrid">
        <div className="qsum" style={{ position: 'static' }}>
          {lines.map((line) => {
            const hasUnitPrice = isValidPositivePrice(line.merchandise.price.amount);
            const unitPrice = parseFloat(line.merchandise.price.amount) || 0;
            const lineTotal = parseFloat(line.cost.totalAmount.amount) || 0;
            const currency = line.cost.totalAmount.currencyCode || 'AED';
            const imgUrl = line.merchandise.image?.url || '';
            return (
              <div key={line.id} className="qline">
                {imgUrl ? (
                  <img
                    src={imgUrl.startsWith('/assets/') ? imgUrl : `${imgUrl}${imgUrl.includes('?') ? '&' : '?'}width=160`}
                    alt={line.merchandise.product.title}
                  />
                ) : (
                  <div style={{ width: 56, height: 56, background: '#f4f3ef', borderRadius: 10 }} />
                )}
                <div>
                  <Link
                    href={`/products/${line.merchandise.product.handle}`}
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    <b>{line.merchandise.product.title}</b>
                  </Link>
                  <small>
                    {[
                      line.merchandise.title !== 'Default Title' ? line.merchandise.title : '',
                      hasUnitPrice ? formatMoney(unitPrice, currency) : 'Price coming soon',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </small>
                  <button
                    type="button"
                    className="link"
                    disabled={mutating}
                    style={{ fontSize: 12.5, padding: '2px 0' }}
                    onClick={() => removeItem(line.id)}
                  >
                    Remove
                  </button>
                </div>
                <div style={{ display: 'grid', justifyItems: 'end', gap: 6 }}>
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
                    <span className="price" style={{ fontSize: 14 }}>
                      {formatMoney(lineTotal, currency)}
                    </span>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="pl-out">
          <h3>Order summary</h3>
          <div className="tot" style={{ marginBottom: 8 }}>
            <span>Subtotal</span>
            <b>
              {subtotal && parseFloat(subtotal.amount) > 0
                ? formatMoney(subtotal.amount, subtotal.currencyCode)
                : 'Price coming soon'}
            </b>
          </div>
          <p className="fine">Delivery and any taxes are calculated on Shopify&apos;s secure checkout.</p>

          {cart?.checkoutBlockedReason ? (
            <p className="ferr" role="alert">
              {cart.checkoutBlockedReason}
            </p>
          ) : cart?.checkoutUrl ? (
            <a className="btn block" href={cart.checkoutUrl}>
              Proceed to checkout
            </a>
          ) : null}

          <Link className="btn ghost block" href="/collections/all" style={{ marginTop: 10 }}>
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
