'use client';

import React from 'react';
import Link from 'next/link';
import {
  CATEGORIES,
  EXTRA_IMAGES,
  FEATURED_RECIPE_TITLES,
  HERO_HOME,
  HERO_TRADE,
  PLANNER_LINES,
  PROMO_SLIDES,
  PURPOSES,
  RECIPE_CATEGORIES,
  VENUE_MAP,
} from '@/lib/data/storefront-config';
import { getRecipeByTitleStart } from '@/lib/data/recipes';
import { useStore } from '@/components/common/StoreProvider';
import { HeroCarousel } from '@/components/common/HeroCarousel';
import { BrandStrip } from '@/components/common/BrandStrip';
import { StoryBlock } from '@/components/common/StoryBlock';
import { VenueTiles } from '@/components/common/VenueTiles';
import { CASE_SIZE, waLink } from '@/lib/utils/format';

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
    const servings = Math.round((cafe.orders * (cafe.mix[line.key] || 0)) / 100 * 7);
    const perDelivery = ((servings * line.dose) / line.size) * 1.1;
    return total + (perDelivery > 0 ? Math.ceil(perDelivery / CASE_SIZE) : 0);
  }, 0);
}

export function HomeView() {
  const { isTrade, setMode } = useStore();
  const featuredRecipes = FEATURED_RECIPE_TITLES.map((t) => getRecipeByTitleStart(t)).filter(Boolean);

  if (isTrade) {
    const exampleCases = calculateCafeExampleCases();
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
              <Link className="link" href="/collections/all?view=trade">View all</Link>
            </div>
            <CategoryRail />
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

        <BrandStrip />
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

      <BrandStrip />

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
