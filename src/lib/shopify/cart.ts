import 'server-only';
import { storefrontFetch } from './client';
import type { CartLine, ShopifyCart } from './types';

const CART_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
      totalTaxAmount { amount currencyCode }
    }
    lines(first: 100) {
      edges {
        node {
          id
          quantity
          cost {
            totalAmount { amount currencyCode }
            amountPerQuantity { amount currencyCode }
            compareAtAmountPerQuantity { amount currencyCode }
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              sku
              availableForSale
              selectedOptions { name value }
              price { amount currencyCode }
              compareAtPrice { amount currencyCode }
              image { url altText width height }
              product {
                id
                handle
                title
              }
            }
          }
        }
      }
    }
  }
`;

interface RawCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: ShopifyCart['cost'];
  lines: {
    edges: Array<{ node: CartLine }>;
  };
}

interface CartUserError {
  field?: string[];
  message: string;
}

function mapCart(raw: RawCart | null | undefined): ShopifyCart | null {
  if (!raw) return null;
  return {
    id: raw.id,
    checkoutUrl: raw.checkoutUrl,
    totalQuantity: raw.totalQuantity,
    cost: raw.cost,
    lines: (raw.lines?.edges || []).map((e) => e.node),
  };
}

/** Check real variant availability & price server-side before allowing add-to-cart */
export async function getVariantPriceAndAvailability(variantId: string): Promise<{
  exists: boolean;
  availableForSale: boolean;
  priceAmount: number;
  currencyCode: string;
  title: string;
}> {
  const query = `
    query VariantCheck($id: ID!) {
      node(id: $id) {
        ... on ProductVariant {
          id
          title
          availableForSale
          price { amount currencyCode }
        }
      }
    }
  `;
  const data = await storefrontFetch<{
    node: {
      id?: string;
      title?: string;
      availableForSale?: boolean;
      price?: { amount: string; currencyCode: string };
    } | null;
  }>({
    query,
    variables: { id: variantId },
    revalidate: false,
  });

  if (!data.node?.id) {
    return { exists: false, availableForSale: false, priceAmount: 0, currencyCode: 'AED', title: '' };
  }

  return {
    exists: true,
    availableForSale: Boolean(data.node.availableForSale),
    priceAmount: parseFloat(data.node.price?.amount || '0') || 0,
    currencyCode: data.node.price?.currencyCode || 'AED',
    title: data.node.title || '',
  };
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const query = `
    ${CART_FRAGMENT}
    query GetCart($id: ID!) {
      cart(id: $id) {
        ...CartFields
      }
    }
  `;
  const data = await storefrontFetch<{ cart: RawCart | null }>({
    query,
    variables: { id: cartId },
    revalidate: false,
  });
  return mapCart(data.cart);
}

export async function createCart(lines: Array<{ merchandiseId: string; quantity: number }> = []): Promise<{
  cart: ShopifyCart | null;
  userErrors: CartUserError[];
}> {
  const query = `
    ${CART_FRAGMENT}
    mutation CartCreate($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartCreate: { cart: RawCart | null; userErrors: CartUserError[] };
  }>({
    query,
    variables: { lines },
    revalidate: false,
  });
  return {
    cart: mapCart(data.cartCreate.cart),
    userErrors: data.cartCreate.userErrors || [],
  };
}

export async function addCartLines(
  cartId: string,
  lines: Array<{ merchandiseId: string; quantity: number }>,
): Promise<{ cart: ShopifyCart | null; userErrors: CartUserError[] }> {
  const query = `
    ${CART_FRAGMENT}
    mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartLinesAdd: { cart: RawCart | null; userErrors: CartUserError[] };
  }>({
    query,
    variables: { cartId, lines },
    revalidate: false,
  });
  return {
    cart: mapCart(data.cartLinesAdd.cart),
    userErrors: data.cartLinesAdd.userErrors || [],
  };
}

export async function updateCartLines(
  cartId: string,
  lines: Array<{ id: string; quantity: number }>,
): Promise<{ cart: ShopifyCart | null; userErrors: CartUserError[] }> {
  const query = `
    ${CART_FRAGMENT}
    mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartLinesUpdate: { cart: RawCart | null; userErrors: CartUserError[] };
  }>({
    query,
    variables: { cartId, lines },
    revalidate: false,
  });
  return {
    cart: mapCart(data.cartLinesUpdate.cart),
    userErrors: data.cartLinesUpdate.userErrors || [],
  };
}

export async function removeCartLines(
  cartId: string,
  lineIds: string[],
): Promise<{ cart: ShopifyCart | null; userErrors: CartUserError[] }> {
  const query = `
    ${CART_FRAGMENT}
    mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartLinesRemove: { cart: RawCart | null; userErrors: CartUserError[] };
  }>({
    query,
    variables: { cartId, lineIds },
    revalidate: false,
  });
  return {
    cart: mapCart(data.cartLinesRemove.cart),
    userErrors: data.cartLinesRemove.userErrors || [],
  };
}
