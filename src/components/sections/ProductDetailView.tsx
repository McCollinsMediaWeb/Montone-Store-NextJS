'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/shopify/types';
import { CATEGORY_MAP } from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';
import { useCart } from '@/components/cart/CartProvider';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductCard } from '@/components/product/ProductCard';
import { IconChat, IconCheck, IconCup, IconDoc, IconLeaf, IconMinus, IconPlus, IconTruck } from '@/components/common/Icons';
import { casesWord, formatMoney, packLabelFrom, waLink } from '@/lib/utils/format';
import { resolvePrice } from '@/lib/utils/pricing';

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
}

function howToUseText(categoryKey: string): string {
  return (
    {
      syrups: 'Shake well. Add to coffee, iced drinks, mocktails or milkshakes to taste.',
      pulps: 'Shake well. Blend with ice, milk or yoghurt for smoothies, or use in mocktails and desserts.',
      creams: 'Stir before use. Spread, pipe or use as a filling and topping.',
      toppings: 'Drizzle over desserts, shakes, pancakes and bowls.',
      acai: 'Scoop straight from the tub into bowls, or blend into smoothies.',
      milk: 'Shake well. Steam for coffee or serve chilled.',
      coffee: 'Grind fresh just before brewing, to suit your machine.',
      blends: 'Whisk into hot or cold milk until smooth.',
      softserve: 'Mix the powder with water as shown on the pack until smooth, then pour into the soft-serve machine.',
      choc: 'Melt gently for baking and coatings, or whisk into hot milk for drinks.',
      granola: 'Sprinkle over açai bowls, yoghurt or fruit.',
      water: 'Serve chilled.',
    }[categoryKey] || 'See the pack for directions.'
  );
}

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const { isTrade, quote, addQuoteItem, showToast } = useStore();
  const { addItem, mutating: cartMutating, error: cartError } = useCart();
  const [cases, setCases] = useState(1);
  const [qty, setQty] = useState(1);

  // Selected variant option state
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const first = product.variants[0];
    const map: Record<string, string> = {};
    first?.selectedOptions.forEach((opt) => {
      map[opt.name] = opt.value;
    });
    return map;
  });

  const activeVariant = useMemo(() => {
    if (product.variants.length <= 1) return product.variants[0];
    return (
      product.variants.find((v) =>
        v.selectedOptions.every((o) => selectedOptions[o.name] === o.value),
      ) || product.variants[0]
    );
  }, [product.variants, selectedOptions]);

  const priceInfo = resolvePrice(product, activeVariant);
  const variantPrice = priceInfo.amount;
  const currency = priceInfo.currency;
  const compareAt = priceInfo.compareAt;
  const hasRealPrice = priceInfo.hasPrice;
  const inStock = activeVariant ? activeVariant.availableForSale : product.availableForSale;

  const packLabel = packLabelFrom(product.sizeLabel, product.packNoun);
  const existingQuote = quote.find((q) => q.id === product.handle || q.id === product.id);
  const catCfg = product.categoryKey ? CATEGORY_MAP[product.categoryKey] : undefined;
  const catName = catCfg?.name || 'Shop';
  const catHandle = catCfg?.key || 'all';

  const hasCustomOptions =
    product.options.length > 0 &&
    !(product.options.length === 1 && product.options[0].name === 'Title' && product.options[0].values[0] === 'Default Title');

  function handleAddCases() {
    addQuoteItem(
      {
        id: product.handle,
        handle: product.handle,
        title: product.title,
        sku: activeVariant?.sku || '',
        packLabel,
        imageUrl: product.images[0]?.url || '',
      },
      cases,
    );
    setCases(1);
    showToast('Added to quote list');
  }

  const specRows: Array<[string, string]> = [
    ...(activeVariant?.sku ? [['SKU', activeVariant.sku] as [string, string]] : []),
    ['Pack', packLabel],
    ...(product.sizeLabel ? [['Size', product.sizeLabel] as [string, string]] : []),
    ...(!product.shelfLife.startsWith('See') ? [['Shelf life', product.shelfLife] as [string, string]] : []),
    ...(product.origin ? [['Made in', product.origin] as [string, string]] : []),
    ['Storage', 'Cool, dry place. Refrigerate after opening'],
  ];

  const faqs: Array<[string, string]> = isTrade
    ? [
        ['Why aren’t prices shown?', 'Trade prices depend on your volumes and delivery schedule, so Montone prices each business separately. Send your list and you’ll get prices within one working day.'],
        ['Do I need an account?', 'No. Send your quote request with your business name and a contact number.'],
        ['Can I mix products?', 'Yes. Cases are single-product, and you can mix any products in one quote.'],
        ['How long does it keep?', `${product.shelfLife.startsWith('See') ? 'See the pack for the date' : `${product.shelfLife} unopened`}. Once opened, close tightly and store as shown on the label.`],
      ]
    : [
        ['How long does it keep?', `${product.shelfLife.startsWith('See') ? 'See the pack for the date' : `${product.shelfLife} unopened`}. Once opened, close tightly and store as shown on the label.`],
        ['Do you deliver outside Dubai?', 'Yes, Montone delivers across the UAE. Delivery days are shown at checkout.'],
        ['Can I buy in bulk for my café?', 'Yes. Switch to “For your café” at the top of the page, add products by the case and send the list. Montone replies with prices for your business.'],
      ];

  const shortDesc = product.description.split('\n')[0]?.trim() || product.description;

  return (
    <>
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href={isTrade ? '/?view=trade' : '/'}>Home</Link>
          <span>/</span>
          <Link href={isTrade ? `/collections/${catHandle}?view=trade` : `/collections/${catHandle}`}>
            {catName}
          </Link>
          <span>/</span>
          <span>{product.title}</span>
        </nav>

        <div className="pdp">
          <ProductGallery images={product.images} title={product.title} />

          <div className="info">
            <div className="pills">
              {product.origin ? <span className="pill">Made in {product.origin}</span> : null}
              {!product.shelfLife.startsWith('See') ? <span className="pill">{product.shelfLife} shelf life</span> : null}
              {!inStock ? <span className="pill">Out of stock</span> : <span className="pill ok">In stock</span>}
            </div>

            <h1>{product.title}</h1>

            {!isTrade ? (
              <div className="bigprice">
                {hasRealPrice ? (
                  <span className="price">
                    {formatMoney(variantPrice, currency)}
                    {compareAt ? (
                      <s style={{ marginLeft: 8, color: 'var(--mute)', fontWeight: 400, fontSize: '0.85em' }}>
                        {formatMoney(compareAt, currency)}
                      </s>
                    ) : null}
                  </span>
                ) : (
                  <span className="soon">Price coming soon</span>
                )}
              </div>
            ) : null}

            {shortDesc ? <p className="lede">{shortDesc}</p> : null}

            {hasCustomOptions ? (
              product.options.map((opt) => (
                <div key={opt.id} className="opt">
                  <label>{opt.name}</label>
                  <div className="chips" style={{ flexWrap: 'wrap' }}>
                    {opt.values.map((val) => (
                      <button
                        key={val}
                        type="button"
                        className="chip"
                        aria-pressed={selectedOptions[opt.name] === val}
                        onClick={() => setSelectedOptions((prev) => ({ ...prev, [opt.name]: val }))}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            ) : product.sizeLabel ? (
              <div className="opt">
                <label>{isTrade ? 'Pack' : 'Size'}</label>
                <div className="chips">
                  <span className="chip" aria-pressed="true">
                    {isTrade ? packLabel : product.sizeLabel}
                  </span>
                </div>
              </div>
            ) : null}

            {isTrade ? (
              <>
                <div className="opt">
                  <label>Quantity</label>
                  <div className="buyrow">
                    <span className="step lg">
                      <button type="button" aria-label="Decrease" onClick={() => setCases((c) => Math.max(1, c - 1))}>
                        <IconMinus />
                      </button>
                      <output>
                        {cases} <small>{casesWord(cases)}</small>
                      </output>
                      <button type="button" aria-label="Increase" onClick={() => setCases((c) => c + 1)}>
                        <IconPlus />
                      </button>
                    </span>
                    <button type="button" className="btn" onClick={handleAddCases}>
                      Add to Quote List
                    </button>
                  </div>
                  {existingQuote ? (
                    <span className="inlist">
                      <IconCheck /> {existingQuote.cases} {casesWord(existingQuote.cases)} in your quote list ·{' '}
                      <Link className="link" href="/pages/request-a-quote">View List</Link>
                    </span>
                  ) : null}
                </div>

                <div className="qnote">
                  Prices are quoted for each business. Send your list and Montone replies with prices within
                  one working day.
                </div>

                <Link className="link" style={{ justifySelf: 'start', padding: '6px 0' }} href="/pages/order-planner">
                  Not sure how many cases? Use the order planner
                </Link>

                <table className="spec">
                  <tbody>
                    {specRows.map(([k, v]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="dl">
                  <a href={waLink(`Hello Montone, please send the spec sheet for ${product.title}`)} target="_blank" rel="noopener noreferrer">
                    <IconDoc /> Request Spec Sheet
                  </a>
                  <a href={waLink(`Hello Montone, I would like a sample of ${product.title}`)} target="_blank" rel="noopener noreferrer">
                    <IconCup /> Request a Sample
                  </a>
                </div>

                <a
                  className="btn ghost wa2"
                  href={waLink(`Hello Montone, I have a question about ${product.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconChat /> Ask About This Product on WhatsApp
                </a>
              </>
            ) : (
              <>
                {hasRealPrice && inStock && activeVariant ? (
                  <div className="buyrow">
                    <span className="step lg">
                      <button type="button" aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                        <IconMinus />
                      </button>
                      <output>{qty}</output>
                      <button type="button" aria-label="Increase" onClick={() => setQty((q) => q + 1)}>
                        <IconPlus />
                      </button>
                    </span>
                    <button
                      type="button"
                      className="btn"
                      disabled={cartMutating}
                      onClick={() => addItem(activeVariant.id, qty)}
                    >
                      {cartMutating ? 'Adding…' : `Add to Cart · ${formatMoney(variantPrice * qty, currency)}`}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="buyrow">
                      <button
                        type="button"
                        className="btn"
                        disabled
                        aria-disabled="true"
                      >
                        {!inStock ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                    <div className="qnote">
                      {!inStock
                        ? 'This product is currently out of stock. Message us on WhatsApp to check restock dates.'
                        : 'This product isn’t available to order online yet. Message us on WhatsApp using the green button and we’ll help you order.'}
                    </div>
                  </>
                )}

                {cartError ? (
                  <p className="ferr" role="alert" style={{ margin: 0 }}>
                    {cartError}
                  </p>
                ) : null}

                {!(hasRealPrice && inStock) ? (
                  <a
                    className="btn wa"
                    href={waLink(`Hello Montone, I would like to order ${product.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconChat /> Order on WhatsApp
                  </a>
                ) : null}

                <div className="ship">
                  <span>
                    <IconTruck width={18} height={18} style={{ verticalAlign: '-4px', marginRight: 6 }} />
                    <b>Delivered across the UAE</b>
                  </span>
                  <span className="muted">
                    Delivery options and costs are shown at checkout.{' '}
                    <a className="link" href="https://montone.ae/policies/shipping-policy" target="_blank" rel="noopener noreferrer">
                      Shipping policy
                    </a>
                  </span>
                </div>

                <ul className="facts">
                  <li>
                    <IconLeaf />
                    <span>The same product Montone supplies to UAE cafés</span>
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      <section className="s" style={{ paddingTop: 40 }}>
        <div className="wrap two">
          <div>
            {product.description ? (
              <details className="acc" open>
                <summary>Description</summary>
                <div className="bd" style={{ whiteSpace: 'pre-line' }}>{product.description}</div>
              </details>
            ) : null}
            <details className="acc" open={!product.description}>
              <summary>How to use</summary>
              <div className="bd">{howToUseText(product.categoryKey)}</div>
            </details>
            <details className="acc">
              <summary>Ingredients and allergens</summary>
              <div className="bd">
                {product.images.length > 1
                  ? 'Ingredients and allergens are printed on the pack. Tap the photos above to zoom in on the label. '
                  : 'Ingredients and allergens are printed on the pack. '}
                Ask us on WhatsApp for the full spec sheet.
              </div>
            </details>
            <details className="acc">
              <summary>Storage</summary>
              <div className="bd">Store in a cool, dry place away from sunlight. Refrigerate after opening.</div>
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

      {related.length > 0 ? (
        <section className="s" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sh">
              <div>
                <h2>Pairs Well With</h2>
              </div>
            </div>
            <div className="rail">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <div className="pad-bottom" />
    </>
  );
}
