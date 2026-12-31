'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Product } from '@/lib/shopify/types';
import {
  BRANDS,
  CATEGORIES,
  CATEGORY_MAP,
  CAT_ORDER,
  HOME_BEST_HANDLES,
  PURPOSES,
  PURPOSE_MAP,
  VENUES,
  VENUE_MAP,
} from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';
import { ProductCard } from '@/components/product/ProductCard';
import { IconClose, IconFilter } from '@/components/common/Icons';
import { OrderPlanner } from '@/components/sections/OrderPlanner';
import { packLabelFrom, shortTitle } from '@/lib/utils/format';

export type CollectionKind = 'all' | 'cat' | 'purpose' | 'brand' | 'venue';

interface CollectionViewProps {
  kind: CollectionKind;
  value: string;
  products: Product[];
  allProducts?: Product[];
}

function priceNum(p: Product): number {
  const v = parseFloat(p.priceRange.minVariantPrice.amount);
  return Number.isFinite(v) && v > 0 ? v : Number.POSITIVE_INFINITY;
}

export function CollectionView({ kind, value, products, allProducts }: CollectionViewProps) {
  const router = useRouter();
  const { isTrade, setMode, addQuoteItem, showToast } = useStore();
  const [sort, setSort] = useState('featured');
  const [selected, setSelected] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);

  const effectiveTrade = isTrade || kind === 'venue';
  const tradeSuffix = effectiveTrade && kind !== 'venue' ? '?view=trade' : '';
  const facetField: 'category' | 'productType' = kind === 'cat' ? 'productType' : 'category';
  const facetLabel = facetField === 'productType' ? 'Product type' : 'Category';

  let title = effectiveTrade ? 'Catalogue' : 'All products';
  let intro = effectiveTrade
    ? 'Everything Montone supplies. Add what you need to your quote list by the case.'
    : 'The full Montone range, delivered across the UAE.';
  let crumb = effectiveTrade ? 'Catalogue' : 'Shop';
  let tabs: Array<{ key: string; label: string; href: string; active: boolean }> = [];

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
      { key: 'all', label: 'All Products', href: `/collections/all${tradeSuffix}`, active: kind === 'all' },
      ...CATEGORIES.map((c) => ({
        key: c.key,
        label: c.name,
        href: `/collections/${c.key}${tradeSuffix}`,
        active: kind === 'cat' && c.key === value,
      })),
    ];
  }

  // Facets come strictly from Shopify collection memberships (no string/regex matching)
  const facetOptions = useMemo(() => {
    if (facetField === 'category') {
      const counts = new Map<string, number>();
      for (const p of products) {
        for (const key of p.categoryKeys) {
          counts.set(key, (counts.get(key) || 0) + 1);
        }
      }
      return CATEGORIES.filter((c) => (counts.get(c.key) || 0) > 0).map((c) => ({
        value: c.key,
        label: c.name,
        count: counts.get(c.key) || 0,
      }));
    }

    const counts = new Map<string, number>();
    for (const p of products) {
      const pt = p.productType.trim();
      if (!pt) continue;
      counts.set(pt, (counts.get(pt) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([pt, count]) => ({
      value: pt,
      label: pt,
      count,
    }));
  }, [products, facetField]);

  const activeSelected = useMemo(
    () => selected.filter((s) => facetOptions.some((o) => o.value === s)),
    [selected, facetOptions],
  );

  const primaryGroupKey = (p: Product) =>
    facetField === 'category' ? p.categoryKeys[0] || '' : p.productType.trim();

  const shown = useMemo(() => {
    const list = activeSelected.length
      ? products.filter((p) =>
          facetField === 'category'
            ? p.categoryKeys.some((k) => activeSelected.includes(k))
            : activeSelected.includes(p.productType.trim()),
        )
      : products.slice();

    const groupIndex = (p: Product) => {
      if (facetField === 'category') {
        const idx = p.categoryKeys[0] ? CAT_ORDER.indexOf(p.categoryKeys[0]) : -1;
        return idx >= 0 ? idx : CAT_ORDER.length;
      }
      const idx = facetOptions.findIndex((o) => o.value === p.productType.trim());
      return idx >= 0 ? idx : facetOptions.length;
    };

    if (sort === 'best') {
      list.sort(
        (a, b) =>
          (HOME_BEST_HANDLES.indexOf(a.handle) + 1 || 99) -
          (HOME_BEST_HANDLES.indexOf(b.handle) + 1 || 99),
      );
    } else if (sort === 'price-asc') {
      list.sort((a, b) => priceNum(a) - priceNum(b));
    } else if (sort === 'price-desc') {
      list.sort((a, b) => priceNum(b) - priceNum(a));
    } else if (sort === 'az') {
      list.sort((a, b) => shortTitle(a.title).localeCompare(shortTitle(b.title)));
    } else if (sort === 'za') {
      list.sort((a, b) => shortTitle(b.title).localeCompare(shortTitle(a.title)));
    } else if (sort === 'group') {
      list.sort((a, b) => groupIndex(a) - groupIndex(b) || shortTitle(a.title).localeCompare(shortTitle(b.title)));
    }
    return list;
  }, [products, activeSelected, facetField, sort, facetOptions]);

  function toggleFacet(val: string) {
    setSelected((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  }

  function handleAddStarterKit() {
    products.forEach((p) => {
      addQuoteItem(
        {
          id: p.handle,
          handle: p.handle,
          title: p.title,
          sku: p.variants[0]?.sku || '',
          packLabel: packLabelFrom(p.sizeLabel, p.packNoun),
          imageUrl: p.images[0]?.url || '',
        },
        1,
      );
    });
    showToast(`Added ${products.length} starter kit cases to quote list`);
    router.push('/pages/request-a-quote');
  }

  const hasFacets = facetOptions.length > 0;

  const sorts = effectiveTrade
    ? [
        ['featured', 'Featured'],
        ['az', 'Name, A to Z'],
        ['za', 'Name, Z to A'],
        ...(hasFacets ? [['group', facetLabel]] : []),
      ]
    : [
        ['featured', 'Featured'],
        ['best', 'Bestselling'],
        ['price-asc', 'Price, low to high'],
        ['price-desc', 'Price, high to low'],
        ['az', 'Name, A to Z'],
        ...(hasFacets ? [['group', facetLabel]] : []),
      ];

  const venue = kind === 'venue' ? VENUE_MAP[value] : undefined;

  const renderFacetList = (prefix: string) =>
    facetOptions.map((opt) => (
      <label
        key={opt.value}
        className="fopt"
        htmlFor={`${prefix}-${opt.value.replace(/\W+/g, '')}`}
      >
        <input
          type="checkbox"
          className="fchk"
          id={`${prefix}-${opt.value.replace(/\W+/g, '')}`}
          checked={activeSelected.includes(opt.value)}
          onChange={() => toggleFacet(opt.value)}
        />
        <span>{opt.label}</span>
        <small>{opt.count}</small>
      </label>
    ));

  const renderGrid = () => {
    if (shown.length === 0) {
      return (
        <div className="noresult">
          <b>No products match these filters</b>
          {activeSelected.length > 0 ? (
            <button type="button" className="btn sm ghost" onClick={() => setSelected([])}>
              Clear filters
            </button>
          ) : null}
        </div>
      );
    }

    if (sort !== 'group') {
      return (
        <div className="grid">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} forceTrade={kind === 'venue'} />
          ))}
        </div>
      );
    }

    const groups: Array<{ key: string; label: string; items: Product[] }> = [];
    shown.forEach((p) => {
      const gKey = primaryGroupKey(p) || '__other';
      let grp = groups.find((g) => g.key === gKey);
      if (!grp) {
        grp = {
          key: gKey,
          label:
            gKey === '__other'
              ? 'Other'
              : facetField === 'category'
                ? CATEGORY_MAP[gKey]?.name || gKey
                : gKey,
          items: [],
        };
        groups.push(grp);
      }
      grp.items.push(p);
    });

    return (
      <div className="grid">
        {groups.map((g) => (
          <React.Fragment key={g.key}>
            <div className="ghead">
              <h3>{g.label}</h3>
              <small>{g.items.length}</small>
            </div>
            {g.items.map((p) => (
              <ProductCard key={p.id} product={p} forceTrade={kind === 'venue'} />
            ))}
          </React.Fragment>
        ))}
      </div>
    );
  };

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

      <div className="lst" style={hasFacets ? undefined : { gridTemplateColumns: 'minmax(0, 1fr)' }}>
        {hasFacets ? (
          <aside className="facets" aria-label="Filters">
            <div className="fh">
              <h3>{facetLabel}</h3>
              {activeSelected.length > 0 ? (
                <button type="button" className="link" onClick={() => setSelected([])}>
                  Clear
                </button>
              ) : null}
            </div>
            {renderFacetList('fd')}
          </aside>
        ) : null}

        <div className="res">
          <div className="fbar">
            {hasFacets ? (
              <button type="button" className="fbtn" onClick={() => setFilterOpen(true)}>
                <IconFilter />
                Filter
                {activeSelected.length > 0 ? <b>{activeSelected.length}</b> : null}
              </button>
            ) : null}
            <span className="count">
              {shown.length} product{shown.length === 1 ? '' : 's'}
            </span>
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

          {activeSelected.length > 0 ? (
            <div className="afchips">
              {activeSelected.map((v) => (
                <button
                  key={v}
                  type="button"
                  className="afchip"
                  onClick={() => toggleFacet(v)}
                >
                  {facetField === 'category' ? CATEGORY_MAP[v]?.name || v : v}
                  <IconClose />
                </button>
              ))}
              <button
                type="button"
                className="link"
                style={{ fontSize: 13, padding: '8px 2px' }}
                onClick={() => setSelected([])}
              >
                Clear All
              </button>
            </div>
          ) : null}

          {renderGrid()}
        </div>
      </div>

      {venue ? (
        <>
          <section className="s" style={{ paddingBottom: 0 }}>
            <div className="pl-teaser">
              <div>
                <h2>Starter Kit</h2>
                <p className="muted" style={{ margin: '6px 0 0' }}>
                  One case of each product in this range: {products.length} cases in total. Adjust quantities
                  in your quote list.
                </p>
              </div>
              <button type="button" className="btn" onClick={handleAddStarterKit} disabled={!products.length}>
                Add Starter Kit to Quote List
              </button>
            </div>
          </section>
          <section className="s">
            <div className="sh">
              <div>
                <h2>Plan Your Volumes</h2>
                <p>Preset for {venue.name.toLowerCase()}. Change the numbers to match your venue.</p>
              </div>
            </div>
            <OrderPlanner initialVenue={venue.key} products={allProducts || products} />
          </section>
        </>
      ) : !effectiveTrade ? (
        <>
          <div style={{ height: 40 }} />
          <div className="band">
            <div>
              <h2>Trade Prices for Cafés</h2>
              <p>Switch to café view to add products by the case and request a quote.</p>
            </div>
            <button type="button" className="btn" onClick={() => setMode('trade')}>
              Switch to Café View
            </button>
          </div>
        </>
      ) : null}

      {hasFacets && filterOpen ? (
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
              {renderFacetList('fm')}
            </div>
            <div className="shf">
              <button type="button" className="btn ghost" onClick={() => setSelected([])}>
                Clear
              </button>
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => setFilterOpen(false)}>
                Show {shown.length} product{shown.length === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
