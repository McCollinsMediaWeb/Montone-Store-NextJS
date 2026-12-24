import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RECIPES, getRecipeByHandle } from '@/lib/data/recipes';
import { RECIPE_CATEGORIES, REC_HAS_PACK, REC_NO_BADGE } from '@/lib/data/storefront-config';
import { getAllProducts, getMainRecipeProduct, matchRecipeProducts } from '@/lib/shopify/api';
import { RecipeProductBadge } from '@/components/product/RecipeProductBadge';
import { ProductCard } from '@/components/product/ProductCard';

export const revalidate = 300;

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
    alternates: { canonical: `/recipes/${recipe.h}` },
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

  const allProducts = await getAllProducts();
  const matchedProducts = matchRecipeProducts(recipe, allProducts);
  const mainProduct = getMainRecipeProduct(recipe, matchedProducts);

  const [title, sub] = recipe.t.split(' — ');
  const more = RECIPES.filter((x) => x.blog === recipe.blog && x.h !== recipe.h).slice(0, 4);
  const categoryLabel = RECIPE_CATEGORIES[recipe.blog] || '';

  const hideBadge =
    [...REC_HAS_PACK].some((prefix) => recipe.t.toLowerCase().startsWith(prefix.toLowerCase())) ||
    REC_NO_BADGE.some((prefix) => recipe.h.startsWith(prefix));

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
          {mainProduct && !hideBadge ? <RecipeProductBadge product={mainProduct} /> : null}
        </div>
        <div className="rp-t">
          <span className="kick">{categoryLabel}</span>
          <h1>{title}</h1>
          {sub ? <p className="lede">{sub}</p> : null}
          <div className="rp-body" dangerouslySetInnerHTML={{ __html: recipe.html }} />
        </div>
      </article>

      {matchedProducts.length > 0 ? (
        <section className="s">
          <div className="sh">
            <div>
              <h2>Shop the ingredients</h2>
            </div>
          </div>
          <div className="grid">
            {matchedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}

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
