import 'server-only';
import { storefrontFetch } from './client';
import {
  getCollectionByHandleQuery,
  getCollectionsListQuery,
  getProductByHandleQuery,
  getProductsQuery,
  getSearchProductsQuery,
} from './queries';
import {
  mapShopifyProduct,
  SHOPIFY_COLLECTION_MAP,
  type RawShopifyProduct,
} from './mappers';
import type { Collection, Product, Recipe } from './types';
import { BRANDS, PURPOSE_MAP, VENUE_MAP } from '@/lib/data/storefront-config';
import { shortTitle } from '@/lib/utils/format';

interface ProductsConnectionResponse {
  products: {
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{ node: RawShopifyProduct }>;
  };
}

interface ProductByHandleResponse {
  product: RawShopifyProduct | null;
}

interface CollectionByHandleResponse {
  collection: {
    id: string;
    handle: string;
    title: string;
    description: string;
    image: { url: string; altText: string | null; width?: number; height?: number } | null;
    products: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      edges: Array<{ node: RawShopifyProduct }>;
    };
  } | null;
}

interface CollectionsListResponse {
  collections: {
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      node: {
        id: string;
        handle: string;
        title: string;
        description: string;
        image: { url: string; altText: string | null } | null;
      };
    }>;
  };
}

interface SearchResponse {
  search: {
    edges: Array<{ node: RawShopifyProduct }>;
  };
}

/** Fetch ALL live products from Shopify Storefront API using cursor pagination */
export async function getAllProducts(): Promise<Product[]> {
  try {
    const query = getProductsQuery();
    const collected: Product[] = [];
    let after: string | null = null;
    let hasNextPage = true;
    let guard = 0;

    while (hasNextPage && guard < 10) {
      guard += 1;
      const data: ProductsConnectionResponse = await storefrontFetch<ProductsConnectionResponse>({
        query,
        variables: { first: 100, after },
        revalidate: 300,
        tags: ['shopify-products'],
      });
      collected.push(...data.products.edges.map((e) => mapShopifyProduct(e.node)));
      hasNextPage = data.products.pageInfo.hasNextPage;
      after = data.products.pageInfo.endCursor;
    }

    return collected;
  } catch (err) {
    console.error('Failed to fetch Shopify products:', err instanceof Error ? err.message : err);
    return [];
  }
}

/** Fetch a single live product by handle */
export async function getProductByHandle(handle: string): Promise<Product | null> {
  try {
    const data = await storefrontFetch<ProductByHandleResponse>({
      query: getProductByHandleQuery(),
      variables: { handle },
      revalidate: 300,
      tags: ['shopify-products', `shopify-product-${handle}`],
    });
    return data.product ? mapShopifyProduct(data.product) : null;
  } catch (err) {
    console.error(`Failed to fetch product "${handle}":`, err instanceof Error ? err.message : err);
    return null;
  }
}

/** Fetch a single Shopify collection's products by Shopify handle */
export async function getCollectionByShopifyHandle(shopifyHandle: string): Promise<Collection | null> {
  try {
    const query = getCollectionByHandleQuery();
    const products: Product[] = [];
    let after: string | null = null;
    let hasNextPage = true;
    let meta: { id: string; handle: string; title: string; description: string; image: Collection['image'] } | null = null;
    let guard = 0;

    while (hasNextPage && guard < 10) {
      guard += 1;
      const data: CollectionByHandleResponse = await storefrontFetch<CollectionByHandleResponse>({
        query,
        variables: { handle: shopifyHandle, first: 100, after },
        revalidate: 300,
        tags: ['shopify-collections', `shopify-collection-${shopifyHandle}`],
      });
      if (!data.collection) return null;
      if (!meta) {
        meta = {
          id: data.collection.id,
          handle: data.collection.handle,
          title: data.collection.title,
          description: data.collection.description,
          image: data.collection.image,
        };
      }
      products.push(...data.collection.products.edges.map((e) => mapShopifyProduct(e.node)));
      hasNextPage = data.collection.products.pageInfo.hasNextPage;
      after = data.collection.products.pageInfo.endCursor;
    }

    return meta ? { ...meta, products } : null;
  } catch (err) {
    console.error(`Failed to fetch collection "${shopifyHandle}":`, err instanceof Error ? err.message : err);
    return null;
  }
}

/** Fetch all Shopify collection headers (no products) */
export async function getCollectionsList() {
  try {
    const data = await storefrontFetch<CollectionsListResponse>({
      query: getCollectionsListQuery(),
      variables: { first: 50, after: null },
      revalidate: 300,
      tags: ['shopify-collections'],
    });
    return data.collections.edges.map((e) => e.node);
  } catch (err) {
    console.error('Failed to fetch collections list:', err instanceof Error ? err.message : err);
    return [];
  }
}

/** Resolve products for any Montone URL collection (all, category, purpose, brand, venue) */
export async function getStorefrontCollectionProducts(
  kind: 'all' | 'cat' | 'purpose' | 'brand' | 'venue',
  value: string,
): Promise<Product[]> {
  if (kind === 'all') {
    return getAllProducts();
  }

  if (kind === 'cat') {
    const mapped = SHOPIFY_COLLECTION_MAP[value];
    if (mapped) {
      const handles = Array.isArray(mapped) ? mapped : [mapped];
      const results = await Promise.all(handles.map((h) => getCollectionByShopifyHandle(h)));
      const seen = new Set<string>();
      const merged: Product[] = [];
      for (const col of results) {
        if (!col) continue;
        for (const p of col.products) {
          if (!seen.has(p.handle)) {
            seen.add(p.handle);
            merged.push(p);
          }
        }
      }
      if (merged.length > 0) return merged;
    }
    const all = await getAllProducts();
    return all.filter((p) => p.categoryKey === value);
  }

  const all = await getAllProducts();
  const byHandle = new Map(all.map((p) => [p.handle, p]));

  if (kind === 'purpose' && PURPOSE_MAP[value]) {
    return PURPOSE_MAP[value].handles
      .map((h) => byHandle.get(h))
      .filter((p): p is Product => Boolean(p));
  }

  if (kind === 'venue' && VENUE_MAP[value]) {
    return VENUE_MAP[value].handles
      .map((h) => byHandle.get(h))
      .filter((p): p is Product => Boolean(p));
  }

  if (kind === 'brand' && BRANDS[value]) {
    return all.filter((p) => p.brandKey === value);
  }

  return [];
}

/** Live Storefront API search (with safe empty-result handling) */
export async function searchProducts(term: string, limit = 24): Promise<Product[]> {
  const cleaned = term.trim();
  if (!cleaned) return [];
  try {
    const data = await storefrontFetch<SearchResponse>({
      query: getSearchProductsQuery(),
      variables: { query: cleaned, first: limit },
      revalidate: 60,
    });
    return data.search.edges
      .map((e) => e.node)
      .filter((node) => node && Boolean(node.handle))
      .map(mapShopifyProduct);
  } catch (err) {
    console.error('Shopify search error:', err instanceof Error ? err.message : err);
    return [];
  }
}

/** Original Montone recipe → product alias matching (from montone-design/assets/app.js) */
const REC_ALIAS: Record<string, string> = {
  'raspberry fruit pur': 'montone-red-raspberry-pulp',
  'açaí': 'montone-acai-with-guarana',
};

const MATCHABLE_CATS = new Set(['syrups', 'pulps', 'creams', 'acai', 'milk', 'toppings', 'blends', 'coffee']);

export function matchRecipeProducts(recipe: Recipe, allProducts: Product[]): Product[] {
  const text = `${recipe.t} ${recipe.html}`.toLowerCase().replace(/<[^>]+>/g, ' ');
  return allProducts
    .filter((p) => MATCHABLE_CATS.has(p.categoryKey))
    .filter((p) => {
      const k = shortTitle(p.title)
        .toLowerCase()
        .replace(/\s*\d+%|\(.*?\)/g, '')
        .replace(/\bwith guaran[aá]\b/g, '')
        .trim();
      return (
        (k.length > 3 && text.includes(k)) ||
        Object.entries(REC_ALIAS).some(([alias, handle]) => handle === p.handle && text.includes(alias))
      );
    })
    .slice(0, 6);
}

export function getMainRecipeProduct(recipe: Recipe, matched: Product[]): Product | null {
  if (!matched.length) return null;
  const text = (recipe.html || '').toLowerCase().replace(/<[^>]+>/g, ' ');
  const s0 = Math.max(0, text.indexOf('ingredients'));
  const titleNorm = recipe.t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const pos = (p: Product) => {
    const k = shortTitle(p.title)
      .toLowerCase()
      .replace(/\s*\d+%|\(.*?\)/g, '')
      .replace(/\bwith guaran[aá]\b/g, '')
      .trim();
    const i = text.indexOf(k, s0);
    return i < 0 ? 1e9 : i;
  };
  const inTitle = (p: Product) => (titleNorm.includes(p.categoryKey === 'acai' ? 'acai' : '§') ? 0 : 1);
  const posAlias = (p: Product) => {
    const found = Object.entries(REC_ALIAS).find(([, handle]) => handle === p.handle);
    if (!found) return pos(p);
    const idx = text.indexOf(found[0], s0);
    return Math.min(pos(p), idx < 0 ? 1e9 : idx);
  };

  return matched.slice().sort((a, b) => inTitle(a) - inTitle(b) || posAlias(a) - posAlias(b))[0];
}
