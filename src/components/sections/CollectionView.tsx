'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BRANDS,
  CATEGORIES,
  CATEGORY_MAP,
  PURPOSES,
  PURPOSE_MAP,
  VENUES,
  VENUE_MAP,
} from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';
import { IconClose, IconFilter } from '@/components/common/Icons';
import { OrderPlanner } from '@/components/sections/OrderPlanner';

export type CollectionKind = 'all' | 'cat' | 'purpose' | 'brand' | 'venue';

interface CollectionViewProps {
  kind: CollectionKind;
  value: string;
}

export function CollectionView({ kind, value }: CollectionViewProps) {
  const { isTrade, setMode } = useStore();
  const [sort, setSort] = useState('featured');
  const [filterOpen, setFilterOpen] = useState(false);

  const effectiveTrade = isTrade || kind === 'venue';
  const tradeSuffix = effectiveTrade && kind !== 'venue' ? '?view=trade' : '';

  let title = effectiveTrade ? 'Catalogue' : 'All products';
  let intro = effectiveTrade
    ? 'Everything Montone supplies. Add what you need to your quote list by the case.'
    : 'The full Montone range, delivered across the UAE.';
  let crumb = effectiveTrade ? 'Catalogue' : 'Shop';
  let tabs: Array<{ key: string; label: string; href: string; active: boolean }> = [];
  let facetLabel = kind === 'cat' ? 'Product type' : 'Category';

  if (kind === 'purpose' && PURPOSE_MAP[value]) {
    const p = PURPOSE_MAP[value];
    title = p.name;
    intro = `${p.description}.`;
    crumb = 'Shop by purpose';
    tabs = PURPOSES.map((x) => ({
      key: x.key,
      label: x.name,
      href: `/collections/for-${x.key}`,
      active: x.key === value,
    }));
  } else if (kind === 'brand' && BRANDS[value]) {
    const b = BRANDS[value];
    title = b.name;
    intro = `${b.description}.`;
    crumb = 'Brands';
    tabs = Object.entries(BRANDS).map(([k, x]) => ({
      key: k,
      label: x.name,
      href: `/collections/brand-${k}${tradeSuffix}`,
      active: k === value,
    }));
  } else if (kind === 'venue' && VENUE_MAP[value]) {
    const v = VENUE_MAP[value];
    title = `For ${v.name.toLowerCase()}`;
    intro = `${v.description}. A starter range for this kind of venue.`;
    crumb = 'Shop by venue';
    tabs = VENUES.map((x) => ({
      key: x.key,
      label: x.name,
      href: `/collections/venue-${x.key}`,
      active: x.key === value,
    }));
  } else {
    if (kind === 'cat' && CATEGORY_MAP[value]) {
      title = CATEGORY_MAP[value].name;
      intro = CATEGORY_MAP[value].intro;
    }
    tabs = [
      { key: 'all', label: 'All products', href: `/collections/all${tradeSuffix}`, active: kind === 'all' },
      ...CATEGORIES.map((c) => ({
        key: c.key,
        label: c.name,
        href: `/collections/${c.key}${tradeSuffix}`,
        active: kind === 'cat' && c.key === value,
      })),
    ];
  }

  const groupLabel = kind === 'cat' ? 'Product type' : 'Category';
  const sorts = effectiveTrade
    ? [
        ['featured', 'Featured'],
        ['az', 'Name, A to Z'],
        ['za', 'Name, Z to A'],
        ['group', groupLabel],
        ['new', 'Newest'],
      ]
    : [
        ['featured', 'Featured'],
        ['best', 'Bestselling'],
        ['price-asc', 'Price, low to high'],
        ['price-desc', 'Price, high to low'],
        ['az', 'Name, A to Z'],
        ['group', groupLabel],
        ['new', 'Newest'],
      ];

  const venue = kind === 'venue' ? VENUE_MAP[value] : undefined;

  return (
    <div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href={effectiveTrade ? '/?view=trade' : '/'}>Home</Link>
        <span>/</span>
        <span>{crumb}</span>
        {kind !== 'all' ? (
          <>
            <span>/</span>
            <span>{title}</span>
          </>
        ) : null}
      </nav>

      <div className="lhead">
        <h1>{title}</h1>
        <p className="muted">{intro}</p>
      </div>

      <div className="tabs" role="tablist" aria-label={crumb}>
        {tabs.map((t) => (
          <Link
            key={t.key}
            href={t.href}
            className="tab"
            role="tab"
            aria-selected={t.active}
          >
            {t.label}
          </Link>
        ))}
      </div>

      <div className="lst">
        <aside className="facets" aria-label="Filters">
          <div className="fh">
            <h3>{facetLabel}</h3>
          </div>
          <p className="muted" style={{ fontSize: 13, margin: 0 }}>
            Filter options will populate automatically once live Shopify products are connected in Phase 4.
          </p>
        </aside>

        <div className="res">
          <div className="fbar">
            <button type="button" className="fbtn" onClick={() => setFilterOpen(true)}>
              <IconFilter />
              Filter
            </button>
            <span className="count">Live catalog connects in Phase 4</span>
            <label className="sortsel" htmlFor="sort">
              <span>Sort</span>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                {sorts.map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="noresult">
            <b>Product listings connect to Shopify in Phase 4</b>
            <p className="muted" style={{ margin: '6px 0 0', maxWidth: '52ch' }}>
              No mock product data is used. Once Storefront API credentials are configured in Phase 4, live
              products, prices, stock, variants, filters and sorting will render here.
            </p>
          </div>
        </div>
      </div>

      {venue ? (
        <>
          <section className="s" style={{ paddingBottom: 0 }}>
            <div className="pl-teaser">
              <div>
                <h2>Starter kit</h2>
                <p className="muted" style={{ margin: '6px 0 0' }}>
                  One case of each recommended product in this range: {venue.handles.length} products. Adjust
                  quantities in your quote list.
                </p>
              </div>
              <Link className="btn" href="/pages/order-planner">
                Plan quantities
              </Link>
            </div>
          </section>
          <section className="s">
            <div className="sh">
              <div>
                <h2>Plan your volumes</h2>
                <p>Preset for {venue.name.toLowerCase()}. Change the numbers to match your venue.</p>
              </div>
            </div>
            <OrderPlanner initialVenue={venue.key} />
          </section>
        </>
      ) : !effectiveTrade ? (
        <>
          <div style={{ height: 40 }} />
          <div className="band">
            <div>
              <h2>Trade prices for cafés</h2>
              <p>Switch to café view to add products by the case and request a quote.</p>
            </div>
            <button type="button" className="btn" onClick={() => setMode('trade')}>
              Switch to café view
            </button>
          </div>
        </>
      ) : null}

      {filterOpen ? (
        <div className="layer">
          <div className="scrim" onClick={() => setFilterOpen(false)} />
          <div className="sheet" role="dialog" aria-label="Filter">
            <div className="sht">
              <h3>Filter</h3>
              <button type="button" className="ib" onClick={() => setFilterOpen(false)} aria-label="Close">
                <IconClose />
              </button>
            </div>
            <div className="shb">
              <p className="flab">{facetLabel}</p>
              <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>
                Facet filters will populate from live Shopify products in Phase 4.
              </p>
            </div>
            <div className="shf">
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => setFilterOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
