import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RECIPES, getRecipeByHandle } from '@/lib/data/recipes';
import { RECIPE_CATEGORIES } from '@/lib/data/storefront-config';

export function generateStaticParams() {
  return RECIPES.map((r) => ({ handle: r.h }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const recipe = getRecipeByHandle(handle);
  if (!recipe) return { title: 'Recipe not found | Montone' };
  const [title, sub] = recipe.t.split(' — ');
  return {
    title: `${title} | Montone recipes`,
    description: sub || `Make ${title} with Montone ingredients.`,
  };
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const recipe = getRecipeByHandle(handle);
  if (!recipe) notFound();

  const [title, sub] = recipe.t.split(' — ');
  const more = RECIPES.filter((x) => x.blog === recipe.blog && x.h !== recipe.h).slice(0, 4);
  const categoryLabel = RECIPE_CATEGORIES[recipe.blog] || '';

  return (
    <div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/recipes">Recipes</Link>
        <span>/</span>
        <span>{title}</span>
      </nav>

      <article className="recipe-pg">
        <div className="rp-im">
          {recipe.img ? (
            <img src={recipe.img} alt={title} fetchPriority="high" decoding="async" />
          ) : null}
          {/* Phase 4 integration boundary: Floating "Made with" product badge (respecting REC_HAS_PACK & REC_NO_BADGE) */}
        </div>
        <div className="rp-t">
          <span className="kick">{categoryLabel}</span>
          <h1>{title}</h1>
          {sub ? <p className="lede">{sub}</p> : null}
          <div className="rp-body" dangerouslySetInnerHTML={{ __html: recipe.html }} />
        </div>
      </article>

      {/* Phase 4 integration boundary: "Shop the ingredients" / "Add the ingredients to your quote" product grid */}

      {more.length > 0 ? (
        <section className="s" style={{ paddingTop: 0 }}>
          <div className="sh">
            <div>
              <h2>More {(categoryLabel || 'recipes').toLowerCase()}</h2>
            </div>
            <Link className="link" href="/recipes">All recipes</Link>
          </div>
          <div className="rgrid">
            {more.map((r) => (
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
        </section>
      ) : null}
    </div>
  );
}
