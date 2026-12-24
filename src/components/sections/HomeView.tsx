'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/shopify/types';
import {
  BUNDLES,
  CATEGORIES,
  EXTRA_IMAGES,
  FEATURED_RECIPE_TITLES,
  HERO_HOME,
  HERO_TRADE,
  HOME_BEST_HANDLES,
  PLANNER_LINES,
  PROMO_SLIDES,
  PURPOSES,
  RECIPE_CATEGORIES,
  TRADE_BEST_HANDLES,
  VENUE_MAP,
} from '@/lib/data/storefront-config';
import { getRecipeByTitleStart } from '@/lib/data/recipes';
import { useStore } from '@/components/common/StoreProvider';
import { HeroCarousel } from '@/components/common/HeroCarousel';
import { BrandStrip } from '@/components/common/BrandStrip';
import { StoryBlock } from '@/components/common/StoryBlock';
import { VenueTiles } from '@/components/common/VenueTiles';
import { ProductCard } from '@/components/product/ProductCard';
import { CASE_SIZE, formatMoney, waLink } from '@/lib/utils/format';
import { resolvePrice } from '@/lib/utils/pricing';

function CategoryRail() {
  const { isTrade } = useStore();
  return (
    <div className="cats">
      {CATEGORIES.map((c) => (
        <Link
          key={c.key}
          href={isTrade ? `/collections/${c.key}?view=trade` : `/collections/${c.key}`}
          className={`cat${c.key === 'toppings' ? ' cat-pk' : ''}`}
        >
          <i>
            <img src={c.image} alt={c.name} loading="lazy" decoding="async" />
          </i>
          <span>{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

function PurposeTiles() {
  return (
    <div className="purp">
      {PURPOSES.map((p) => (
        <Link key={p.key} href={`/collections/for-${p.key}`} className="ptile">
          <i>
            <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
          </i>
          <b>{p.name}</b>
          <span>{p.description}</span>
        </Link>
      ))}
    </div>
  );
}

function calculateCafeExampleCases(): number {
  const cafe = VENUE_MAP.cafe;
  return PLANNER_LINES.reduce((total, line) => {
    const servings = Math.round(((cafe.orders * (cafe.mix[line.key] || 0)) / 100) * 7);
    const perDelivery = ((servings * line.dose) / line.size) * 1.1;
    return total + (perDelivery > 0 ? Math.ceil(perDelivery / CASE_SIZE) : 0);
  }, 0);
}

function bundlePriceDisplay(products: Product[]): React.ReactNode {
  const resolved = products.map((p) => resolvePrice(p, p.variants[0]));
  const allPriced = products.length > 0 && resolved.every((r) => r.hasPrice);
  if (!allPriced) return <span className="soon">Price coming soon</span>;
  const total = resolved.reduce((a, r) => a + r.amount, 0);
  return <span className="price">{formatMoney(total, resolved[0]?.currency || 'AED')}</span>;
}

export function HomeView({ products }: { products: Product[] }) {
  const { isTrade, setMode } = useStore();
  const [tradeTab, setTradeTab] = useState<string>('all');

  const byHandle = useMemo(() => new Map(products.map((p) => [p.handle, p])), [products]);
  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.brandKey] = (counts[p.brandKey] || 0) + 1;
    });
    return counts;
  }, [products]);

  const homeBest = useMemo(
    () => HOME_BEST_HANDLES.map((h) => byHandle.get(h)).filter((p): p is Product => Boolean(p)),
    [byHandle],
  );

  const tradeShown = useMemo(() => {
    if (tradeTab === 'all') {
      return TRADE_BEST_HANDLES.map((h) => byHandle.get(h)).filter((p): p is Product => Boolean(p)).slice(0, 8);
    }
    return products.filter((p) => p.categoryKey === tradeTab).slice(0, 8);
  }, [tradeTab, byHandle, products]);

  const featuredRecipes = FEATURED_RECIPE_TITLES.map((t) => getRecipeByTitleStart(t)).filter(Boolean);

  if (isTrade) {
    const exampleCases = calculateCafeExampleCases();
    const tradeTabs = [['all', 'Popular'], ...CATEGORIES.map((c) => [c.key, c.name])];
    return (
      <>
        <div className="wrap">
          <section className="hero">
            <HeroCarousel slides={HERO_TRADE} />
          </section>
          <div className="benefits">
            <div><b>Prices for your volume</b><span>Every business gets its own quote.</span></div>
            <div><b>No account needed</b><span>Send your list with your business details.</span></div>
            <div><b>Reply in one working day</b><span>On WhatsApp, with prices and delivery days.</span></div>
            <div><b>Free samples</b><span>Test new menu items before you commit.</span></div>
          </div>
        </div>

        <section className="s">
          <div className="wrap">
            <div className="sh">
              <div>
                <h2>Catalogue</h2>
                <p>Add products to your quote list by the case.</p>
              </div>
              <Link className="link" href={tradeTab === 'all' ? '/collections/all?view=trade' : `/collections/${tradeTab}?view=trade`}>
                View all
              </Link>
            </div>
            <div className="tabs" role="tablist" aria-label="Categories">
              {tradeTabs.map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  className="tab"
                  role="tab"
                  aria-selected={k === tradeTab}
                  onClick={() => setTradeTab(k)}
                >
                  {label}
                </button>
              ))}
            </div>
            {tradeShown.length > 0 ? (
              <div className="grid" style={{ marginTop: 20 }}>
                {tradeShown.map((p) => (
                  <ProductCard key={p.id} product={p} forceTrade />
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <section className="s" style={{ paddingTop: 0 }} id="how">
          <div className="wrap">
            <div className="sh"><div><h2>How quotes work</h2></div></div>
            <ol className="steps" style={{ padding: 0, margin: 0 }}>
              <li><div><b>Build your list</b><span>Add products by the case from the catalogue, or let the order planner suggest quantities.</span></div></li>
              <li><div><b>Send it with your business details</b><span>Your business name and a contact number. No account or password.</span></div></li>
              <li><div><b>Get your prices</b><span>Montone replies on WhatsApp within one working day. Confirm the quote and delivery is booked.</span></div></li>
            </ol>
            <div className="how-start">
              <Link className="btn lg" href="/collections/all?view=trade">Start a quote list</Link>
            </div>
          </div>
        </section>

        <section className="s" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sh">
              <div>
                <h2>Shop by venue</h2>
                <p>A starter range picked for how your kitchen works.</p>
              </div>
            </div>
            <VenueTiles />
          </div>
        </section>

        <section className="s" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="pl-teaser">
              <div>
                <h2>Work out how much to order</h2>
                <p className="muted" style={{ margin: '8px 0 0', maxWidth: '52ch' }}>
                  Enter your orders per day and your menu. The planner works out cases per delivery and adds
                  them to your quote list.
                </p>
              </div>
              <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
                <div className="eg">
                  <span>
                    Example: café, 150 orders a day
                    <b>{exampleCases} cases a week</b>
                  </span>
                </div>
                <Link className="btn" href="/pages/order-planner">Open the order planner</Link>
              </div>
            </div>
          </div>
        </section>

        <BrandStrip counts={brandCounts} />
        <StoryBlock />

        <section className="s" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="band">
              <div>
                <h2>Free samples for new menus</h2>
                <p>Ask for samples and recipe cards for your team on WhatsApp.</p>
              </div>
              <a
                className="btn"
                href={waLink('Hello Montone, I would like samples for a new menu.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Request samples
              </a>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="wrap">
        <section className="hero">
          <HeroCarousel slides={HERO_HOME} />
        </section>
      </div>

      <section className="s cats-s">
        <div className="wrap">
          <div className="sh">
            <div><h2>Shop by category</h2></div>
            <Link className="link" href="/collections/all">Shop all</Link>
          </div>
          <CategoryRail />
        </div>
      </section>

      <section className="hero promo-hero" aria-label="Featured ranges">
        <HeroCarousel slides={PROMO_SLIDES} useH2 />
      </section>

      <BrandStrip counts={brandCounts} />

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh">
            <div>
              <h2>Shop by purpose</h2>
              <p>Start from what you want to make.</p>
            </div>
          </div>
          <PurposeTiles />
        </div>
      </section>

      {homeBest.length > 0 ? (
        <section className="s" style={{ paddingTop: 0 }} id="best">
          <div className="wrap">
            <div className="sh">
              <div>
                <h2>Where to start</h2>
                <p>Eight products from across the range.</p>
              </div>
              <Link className="link" href="/collections/all">Shop all</Link>
            </div>
            <div className="grid">
              {homeBest.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh">
            <div>
              <h2>Bundles</h2>
              <p>Sets for coffee, mocktails and açai bowls.</p>
            </div>
          </div>
          <div className="bundles">
            {BUNDLES.map((b) => {
              const bProducts = b.handles
                .map((h) => byHandle.get(h))
                .filter((p): p is Product => Boolean(p));
              if (!bProducts.length) return null;
              return (
                <article key={b.name} className="bundle">
                  <div className="st">
                    {bProducts.map((p) =>
                      p.images[0]?.url ? (
                        <img
                          key={p.id}
                          src={`${p.images[0].url}${p.images[0].url.includes('?') ? '&' : '?'}width=400`}
                          alt={p.title}
                          loading="lazy"
                        />
                      ) : null,
                    )}
                  </div>
                  <div>
                    <b>{b.name}</b>
                    <ul>
                      {bProducts.map((p) => (
                        <li key={p.id}>{p.title}</li>
                      ))}
                    </ul>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                      {bundlePriceDisplay(bProducts)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="season">
            <div className="t">
              <h2>Pistachio lattes for cooler evenings</h2>
              <p>Stir a spoon of Montone pistachio cream into steamed MilkLab oat.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <Link className="btn sm" href="/products/montone-pistachio-cream-30">See pistachio cream</Link>
                <Link className="link" href="/products/milklab-oat-milk">See oat milk</Link>
              </div>
            </div>
            <div className="im photo">
              <img
                src={EXTRA_IMAGES.seasonPistachio}
                alt="Pistachio latte with Montone pistachio cream and MilkLab oat"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="s" style={{ paddingTop: 0 }} id="recipes">
        <div className="wrap">
          <div className="sh">
            <div>
              <h2>Recipes from the Montone kitchen</h2>
              <p>Drinks and desserts made with Montone products.</p>
            </div>
            <Link className="link" href="/recipes">All recipes</Link>
          </div>
          <div className="recipes">
            {featuredRecipes.map((r) =>
              r ? (
                <Link key={r.h} className="rcard2" href={`/recipes/${r.h}`}>
                  <i>
                    {r.img ? (
                      <img src={r.img} alt={r.t.split(' — ')[0]} loading="lazy" decoding="async" />
                    ) : null}
                  </i>
                  <small>{RECIPE_CATEGORIES[r.blog] || ''}</small>
                  <b>{r.t.split(' — ')[0]}</b>
                </Link>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <StoryBlock />

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="band">
            <div>
              <h2>Trade prices for cafés and restaurants</h2>
              <p>
                Switch to café view, add products by the case and send the list. Montone replies with prices
                for your business.
              </p>
            </div>
            <button type="button" className="btn" onClick={() => setMode('trade')}>
              Get a trade quote
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
