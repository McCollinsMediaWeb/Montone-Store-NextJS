import type { Product, ProductVariant } from '@/lib/shopify/types';

export interface ResolvedPrice {
  hasPrice: boolean;
  amount: number;
  currency: string;
  compareAt: number | null;
}

export function isValidPositivePrice(rawAmount: string | number | undefined | null): boolean {
  const num = typeof rawAmount === 'number' ? rawAmount : parseFloat(String(rawAmount ?? ''));
  return Number.isFinite(num) && num > 0;
}

/** Shared single-source-of-truth pricing resolver for ProductCard, PDP, and bundles */
export function resolvePrice(product: Product, variant?: ProductVariant | null): ResolvedPrice {
  const rawPrice = variant?.price.amount ?? product.priceRange.minVariantPrice.amount;
  const currency = variant?.price.currencyCode || product.priceRange.minVariantPrice.currencyCode || 'AED';
  const amount = parseFloat(String(rawPrice ?? ''));
  const hasPrice = Number.isFinite(amount) && amount > 0;

  const rawCompare = variant?.compareAtPrice?.amount ?? product.compareAtPriceRange?.minVariantPrice.amount;
  const compareNum = rawCompare ? parseFloat(rawCompare) : NaN;
  const compareAt = hasPrice && Number.isFinite(compareNum) && compareNum > amount ? compareNum : null;

  return {
    hasPrice,
    amount: hasPrice ? amount : 0,
    currency,
    compareAt,
  };
}
