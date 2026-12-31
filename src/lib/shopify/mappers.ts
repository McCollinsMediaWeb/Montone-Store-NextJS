import type { Product, ProductCollectionRef, ProductImage, ProductVariant } from './types';
import { CATEGORY_MAP, matchCategoryKeysFromShopifyCollections } from '@/lib/data/storefront-config';

export interface RawShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description?: string;
  descriptionHtml?: string;
  vendor?: string;
  productType?: string;
  tags?: string[];
  availableForSale?: boolean;
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
    maxVariantPrice: { amount: string; currencyCode: string };
  };
  compareAtPriceRange?: {
    minVariantPrice: { amount: string; currencyCode: string };
    maxVariantPrice: { amount: string; currencyCode: string };
  };
  images?: { edges: Array<{ node: ProductImage }> };
  options?: Array<{ id: string; name: string; values: string[] }>;
  variants?: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        sku?: string | null;
        availableForSale?: boolean;
        price: { amount: string; currencyCode: string };
        compareAtPrice?: { amount: string; currencyCode: string } | null;
        selectedOptions?: Array<{ name: string; value: string }>;
        image?: ProductImage | null;
      };
    }>;
  };
  collections?: {
    edges: Array<{
      node: {
        id: string;
        handle: string;
        title: string;
      };
    }>;
  };
  originMetafield?: { value?: string | null } | null;
  sizeMetafield?: { value?: string | null } | null;
  shelfMetafield?: { value?: string | null } | null;
}

/** Exact white-background pack shot override from original Montone storefront */
const IMAGE_FIX_OVERRIDES: Record<string, string> = {
  'coconut-soft-ice-cream-powder': '/assets/img/v7/product-coconut-soft-ice-cream.jpg',
};

const TITLE_OVERRIDES: Record<string, string> = {
  'white-chocolate': 'Montone white chocolate callets',
  'milk-chocolate': 'Montone milk chocolate callets',
  'peanut-sauce': 'Montone peanut sauce',
  'white-chocolate-topping': 'Montone white chocolate topping',
  'caramel-topping': 'Montone caramel topping',
  'ube-powder': 'Montone ube powder',
  'coconut-soft-ice-cream-powder': 'Montone coconut soft ice cream powder',
  'mango-soft-ice-cream-powder': 'Montone mango soft ice cream powder',
  'montone-ke-bueno': 'Montone Ke Bueno hazelnut cream',
  'mai-dubai-glass-bottle-still-water': 'Mai Dubai still water, glass bottle 330 ml',
  'mai-dubai-glass-bottle-sparkling-water': 'Mai Dubai sparkling water, glass bottle 330 ml',
  'mai-dubai-glass-bottle-still-water-1': 'Mai Dubai still water, glass bottle 750 ml',
  'mai-dubai-glass-bottle-sparkling-water-1': 'Mai Dubai sparkling water, glass bottle 750 ml',
};

const MINOR_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);
const UNIT_WORDS = new Set(['ml', 'l', 'g', 'kg']);
const BRAND_CASING: Record<string, string> = {
  milklab: 'MilkLab',
  uae: 'UAE',
  bbq: 'BBQ',
};

function toTitleCase(input: string): string {
  const tokens = input.replace(/\s+/g, ' ').trim().split(' ');
  return tokens
    .map((word, index) => {
      if (!word) return word;
      // Preserve leading punctuation like "("
      const match = word.match(/^([([{"']*)(.*?)([)\]}"',.:;!?]*)$/);
      if (!match) return word;
      const [, lead, core, trail] = match;
      if (!core) return word;

      const lower = core.toLowerCase();
      if (BRAND_CASING[lower]) {
        return `${lead}${BRAND_CASING[lower]}${trail}`;
      }
      // Keep metric units lowercase (except standalone "L" for litres)
      if (lower === 'l' && index > 0 && /^\d/.test(tokens[index - 1])) {
        return `${lead}L${trail}`;
      }
      if (UNIT_WORDS.has(lower) && index > 0 && /^\d/.test(tokens[index - 1])) {
        return `${lead}${lower}${trail}`;
      }
      // Keep minor words lowercase unless first word or right after opening punctuation
      if (index > 0 && !lead && MINOR_WORDS.has(lower)) {
        return `${lead}${lower}${trail}`;
      }
      // Capitalize first letter (and after hyphen), preserving rest of word for acronyms like "100%" or "30%"
      const titled = core
        .split('-')
        .map((part) => {
          const pLower = part.toLowerCase();
          if (BRAND_CASING[pLower]) return BRAND_CASING[pLower];
          return part.charAt(0).toUpperCase() + part.slice(1);
        })
        .join('-');
      return `${lead}${titled}${trail}`;
    })
    .join(' ');
}

function deriveBrandKey(title: string): string {
  const lower = title.toLowerCase();
  if (/^milklab/.test(lower)) return 'milklab';
  if (/^mai dubai/.test(lower)) return 'maidubai';
  if (/rubicon/.test(lower)) return 'rubicon';
  return 'montone';
}

function normalizeSizeLabel(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  const m = cleaned.replace(',', '.').match(/([\d.]+)\s*(kg|g|ml|l)\b/i);
  if (!m) return cleaned;
  let num = parseFloat(m[1]);
  let unit = m[2].toLowerCase();
  if (unit === 'g' && num >= 1000) {
    num /= 1000;
    unit = 'kg';
  }
  if (unit === 'ml' && num >= 1000) {
    num /= 1000;
    unit = 'l';
  }
  return `${Number(num.toFixed(2))} ${unit === 'l' ? 'L' : unit}`;
}

export function mapShopifyProduct(raw: RawShopifyProduct): Product {
  const tags = raw.tags || [];
  const collections: ProductCollectionRef[] = (raw.collections?.edges || [])
    .map((e) => e.node)
    .filter((c): c is ProductCollectionRef => Boolean(c?.handle && c?.title && c.handle !== 'frontpage'))
    .map((c) => ({ id: c.id, handle: c.handle, title: c.title }));
  const categoryKeys = matchCategoryKeysFromShopifyCollections(collections);
  const categoryKey = categoryKeys[0] || '';
  const catCfg = categoryKey ? CATEGORY_MAP[categoryKey] : undefined;
  const rawTitle = raw.title.replace(/\s+/g, ' ').trim();
  const title = toTitleCase(TITLE_OVERRIDES[raw.handle] || rawTitle || raw.handle);

  const rawImages = (raw.images?.edges || []).map((e) => e.node);
  const fixUrl = IMAGE_FIX_OVERRIDES[raw.handle];
  const images: ProductImage[] = fixUrl
    ? [{ url: fixUrl, altText: title }, ...rawImages]
    : rawImages;

  const variants: ProductVariant[] = (raw.variants?.edges || []).map(({ node }) => ({
    id: node.id,
    title: node.title,
    sku: node.sku || '',
    availableForSale: Boolean(node.availableForSale),
    price: node.price,
    compareAtPrice: node.compareAtPrice || null,
    selectedOptions: node.selectedOptions || [],
    image: node.image || null,
  }));

  const rawDesc = (raw.description || '').trim();
  const origin = raw.originMetafield?.value?.trim() || null;

  // Dynamically extract container noun & shelf life from Shopify description only when metafield is missing
  const descSizeMatch = rawDesc.match(/supplied in a ([\d.,]+ ?(?:kg|l|ml|g))\s*(bottle|tub|bag|carton|pouch)?/i);
  const descLifeMatch = rawDesc.match(/shelf life of (\d+\s*months?)/i);

  const baseSize = normalizeSizeLabel(raw.sizeMetafield?.value || descSizeMatch?.[1] || '');
  const containerNoun = descSizeMatch?.[2]?.toLowerCase() || '';
  const sizeLabel =
    baseSize && containerNoun && !baseSize.toLowerCase().includes(containerNoun)
      ? `${baseSize} ${containerNoun}`
      : baseSize;

  const shelfLife =
    raw.shelfMetafield?.value?.trim() ||
    (descLifeMatch?.[1] ? descLifeMatch[1].replace(/\s+/g, ' ').toLowerCase() : '') ||
    'See pack';

  const doseUnit = /\b(kg|g)\b/i.test(baseSize) ? 'g' : 'ml';
  const packNoun = containerNoun ? `${containerNoun}s` : 'units';

  return {
    id: raw.id,
    handle: raw.handle,
    title,
    description: rawDesc,
    descriptionHtml: raw.descriptionHtml || undefined,
    vendor: raw.vendor || 'Montone',
    tags,
    availableForSale: Boolean(raw.availableForSale),
    images,
    options: raw.options || [],
    variants,
    priceRange: raw.priceRange,
    compareAtPriceRange: raw.compareAtPriceRange,
    collections,
    categoryKeys,
    categoryKey,
    categoryTitle: catCfg?.name || collections[0]?.title || '',
    brandKey: deriveBrandKey(title),
    productType: (raw.productType || '').trim(),
    origin,
    sizeLabel,
    shelfLife,
    dose: catCfg?.defaultDose ?? (doseUnit === 'g' ? 25 : 30),
    doseUnit: catCfg?.defaultDoseUnit ?? doseUnit,
    unitAmount: null,
    packNoun: catCfg?.defaultPackNoun ?? packNoun,
  };
}
