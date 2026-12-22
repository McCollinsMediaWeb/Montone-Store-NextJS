'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { RECIPES } from '@/lib/data/recipes';
import { RECIPE_CATEGORIES } from '@/lib/data/storefront-config';

export function RecipesView() {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const cats = ['all', ...Object.keys(RECIPE_CATEGORIES).filter((k) => RECIPES.some((r) => r.blog === k))];
  const filtered = RECIPES.filter((r) => selectedCat === 'all' || r.blog === selectedCat);

  return (
    <div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Recipes</span>
      </nav>
      <div className="lhead">
        <h1>Recipes</h1>
        <p className="muted">
          Drinks and desserts from the Montone kitchen, made with our syrups, pulps, creams and açai.
        </p>
      </div>
      <div className="tabs" role="tablist" aria-label="Recipe categories">
        {cats.map((k) => {
          const count = k === 'all' ? RECIPES.length : RECIPES.filter((r) => r.blog === k).length;
          return (
            <button
              key={k}
              type="button"
              className="tab"
              role="tab"
              aria-selected={k === selectedCat}
              onClick={() => setSelectedCat(k)}
            >
              {k === 'all' ? 'All recipes' : RECIPE_CATEGORIES[k]}
              <small>{count}</small>
            </button>
          );
        })}
      </div>
      <div className="rgrid">
        {filtered.map((r) => (
          <Link key={r.h} className="rcard2" href={`/recipes/${r.h}`}>
            <i>
              {r.img ? (
                <img src={r.img} alt={r.t.split(' — ')[0]} loading="lazy" decoding="async" />
              ) : null}
            </i>
            <small>{RECIPE_CATEGORIES[r.blog] || ''}</small>
            <b>{r.t.split(' — ')[0]}</b>
          </Link>
        ))}
      </div>
    </div>
  );
}
