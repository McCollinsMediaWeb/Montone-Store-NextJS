import 'server-only';
import { getShopifyConfig } from './client';

function buildMetafieldFragments(): string {
  const { metafields } = getShopifyConfig();
  const parts: string[] = [];
  if (metafields.origin) {
    parts.push(
      `originMetafield: metafield(namespace: "${metafields.origin.namespace}", key: "${metafields.origin.key}") { value type }`,
    );
  }
  if (metafields.size) {
    parts.push(
      `sizeMetafield: metafield(namespace: "${metafields.size.namespace}", key: "${metafields.size.key}") { value type }`,
    );
  }
  if (metafields.shelf) {
    parts.push(
      `shelfMetafield: metafield(namespace: "${metafields.shelf.namespace}", key: "${metafields.shelf.key}") { value type }`,
    );
  }
  return parts.join('\n  ');
}

function buildProductFields(): string {
  const mf = buildMetafieldFragments();
  return `
  id
  handle
  title
  description
  descriptionHtml
  vendor
  productType
  tags
  availableForSale
  priceRange {
    minVariantPrice { amount currencyCode }
    maxVariantPrice { amount currencyCode }
  }
  compareAtPriceRange {
    minVariantPrice { amount currencyCode }
    maxVariantPrice { amount currencyCode }
  }
  images(first: 10) {
    edges {
      node { url altText width height }
    }
  }
  options {
    id
    name
    values
  }
  variants(first: 50) {
    edges {
      node {
        id
        title
        sku
        availableForSale
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
        selectedOptions { name value }
        image { url altText width height }
      }
    }
  }
  collections(first: 20) {
    edges {
      node { id handle title }
    }
  }
  ${mf}
`;
}

export function getProductsQuery(): string {
  return `
    query GetProducts($first: Int!, $after: String) {
      products(first: $first, after: $after) {
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          node {
            ${buildProductFields()}
          }
        }
      }
    }
  `;
}

export function getProductByHandleQuery(): string {
  return `
    query GetProductByHandle($handle: String!) {
      product(handle: $handle) {
        ${buildProductFields()}
      }
    }
  `;
}

export function getCollectionByHandleQuery(): string {
  return `
    query GetCollectionByHandle($handle: String!, $first: Int!, $after: String) {
      collection(handle: $handle) {
        id
        handle
        title
        description
        image { url altText width height }
        products(first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              ${buildProductFields()}
            }
          }
        }
      }
    }
  `;
}

export function getCollectionByIdQuery(): string {
  return `
    query GetCollectionById($id: ID!, $first: Int!, $after: String) {
      collection(id: $id) {
        id
        handle
        title
        description
        image { url altText width height }
        products(first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              ${buildProductFields()}
            }
          }
        }
      }
    }
  `;
}

export function getCollectionsListQuery(): string {
  return `
    query GetCollectionsList($first: Int!, $after: String) {
      collections(first: $first, after: $after) {
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          node {
            id
            handle
            title
            description
            image { url altText width height }
          }
        }
      }
    }
  `;
}

export function getSearchProductsQuery(): string {
  return `
    query SearchProducts($query: String!, $first: Int!) {
      search(query: $query, first: $first, types: [PRODUCT]) {
        edges {
          node {
            ... on Product {
              ${buildProductFields()}
            }
          }
        }
      }
    }
  `;
}
