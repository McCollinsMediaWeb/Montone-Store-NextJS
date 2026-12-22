import 'server-only';

export interface ShopifyMetafieldRef {
  namespace: string;
  key: string;
}

export interface ShopifyConfig {
  storeDomain: string;
  storefrontToken: string;
  apiVersion: string;
  metafields: {
    origin: ShopifyMetafieldRef | null;
    size: ShopifyMetafieldRef | null;
    shelf: ShopifyMetafieldRef | null;
  };
}

export class ShopifyConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ShopifyConfigError';
  }
}

export class ShopifyApiError extends Error {
  status?: number;
  graphqlErrors?: Array<{ message: string; extensions?: Record<string, unknown> }>;

  constructor(
    message: string,
    opts?: {
      status?: number;
      graphqlErrors?: Array<{ message: string; extensions?: Record<string, unknown> }>;
    },
  ) {
    super(message);
    this.name = 'ShopifyApiError';
    this.status = opts?.status;
    this.graphqlErrors = opts?.graphqlErrors;
  }
}

export function parseMetafieldRef(raw: string | undefined): ShopifyMetafieldRef | null {
  const value = (raw || '').trim();
  if (!value) return null;
  const dot = value.indexOf('.');
  if (dot <= 0 || dot >= value.length - 1) return null;
  return {
    namespace: value.slice(0, dot).trim(),
    key: value.slice(dot + 1).trim(),
  };
}

function normalizeDomain(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '');
}

export function getShopifyConfig(): ShopifyConfig {
  const rawDomain = process.env.SHOPIFY_STORE_DOMAIN || '';
  const storefrontToken = (process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || '').trim();
  const apiVersion = (process.env.SHOPIFY_API_VERSION || '2026-10').trim();

  const missing: string[] = [];
  if (!rawDomain.trim()) missing.push('SHOPIFY_STORE_DOMAIN');
  if (!storefrontToken) missing.push('SHOPIFY_STOREFRONT_ACCESS_TOKEN');

  if (missing.length > 0) {
    throw new ShopifyConfigError(
      `Missing required Shopify environment variable(s): ${missing.join(', ')}`,
    );
  }

  return {
    storeDomain: normalizeDomain(rawDomain),
    storefrontToken,
    apiVersion,
    metafields: {
      origin: parseMetafieldRef(process.env.SHOPIFY_PRODUCT_ORIGIN_METAFIELD),
      size: parseMetafieldRef(process.env.SHOPIFY_PRODUCT_SIZE_METAFIELD),
      shelf: parseMetafieldRef(process.env.SHOPIFY_PRODUCT_SHELF_METAFIELD),
    },
  };
}

export interface StorefrontFetchOptions {
  query: string;
  variables?: Record<string, unknown>;
  timeoutMs?: number;
  revalidate?: number | false;
  tags?: string[];
}

export async function storefrontFetch<T>({
  query,
  variables,
  timeoutMs = 10_000,
  revalidate = 300,
  tags,
}: StorefrontFetchOptions): Promise<T> {
  const config = getShopifyConfig();
  const endpoint = `https://${config.storeDomain}/api/${config.apiVersion}/graphql.json`;

  // Select header based on token type without ever logging the token
  const authHeaderName = config.storefrontToken.startsWith('shpat_')
    ? 'Shopify-Storefront-Private-Token'
    : 'X-Shopify-Storefront-Access-Token';

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const fetchInit: RequestInit & { next?: { revalidate?: number | false; tags?: string[] } } = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        [authHeaderName]: config.storefrontToken,
      },
      body: JSON.stringify({ query, variables }),
      signal: controller.signal,
    };

    if (revalidate === false) {
      fetchInit.cache = 'no-store';
    } else {
      fetchInit.next = { revalidate, ...(tags?.length ? { tags } : {}) };
    }

    const res = await fetch(endpoint, fetchInit);

    if (!res.ok) {
      throw new ShopifyApiError(`Shopify Storefront API HTTP error ${res.status}`, {
        status: res.status,
      });
    }

    const json = (await res.json()) as {
      data?: T;
      errors?: Array<{ message: string; extensions?: Record<string, unknown> }>;
    };

    if (Array.isArray(json.errors) && json.errors.length > 0) {
      throw new ShopifyApiError(
        `Shopify Storefront GraphQL error: ${json.errors.map((e) => e.message).join('; ')}`,
        { graphqlErrors: json.errors },
      );
    }

    if (!json.data) {
      throw new ShopifyApiError('Shopify Storefront API returned empty data payload');
    }

    return json.data;
  } catch (err) {
    if (err instanceof ShopifyApiError || err instanceof ShopifyConfigError) {
      throw err;
    }
    if (err instanceof Error && err.name === 'AbortError') {
      throw new ShopifyApiError(`Shopify Storefront API request timed out after ${timeoutMs}ms`);
    }
    throw new ShopifyApiError(
      `Shopify Storefront API network error: ${err instanceof Error ? err.message : 'Unknown error'}`,
    );
  } finally {
    clearTimeout(timer);
  }
}
