import { NextRequest, NextResponse } from 'next/server';
import {
  addCartLines,
  createCart,
  getCart,
  getVariantPriceAndAvailability,
  removeCartLines,
  updateCartLines,
} from '@/lib/shopify/cart';
import type { ShopifyCart } from '@/lib/shopify/types';
import { isValidPositivePrice } from '@/lib/utils/pricing';

const CART_COOKIE = 'mt_shopify_cart_id';
const VARIANT_GID_RE = /^gid:\/\/shopify\/ProductVariant\/\d+$/;
const LINE_GID_RE = /^gid:\/\/shopify\/CartLine\/.+$/;

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 60 * 60 * 24 * 14, // 14 days
};

/** Strip internal Shopify cart ID before returning payload to browser */
function sanitizeCart(cart: ShopifyCart | null) {
  if (!cart) return null;
  const hasZeroPricedItem = cart.lines.some((line) => !isValidPositivePrice(line.merchandise.price.amount));
  const hasUnavailableItem = cart.lines.some((line) => !line.merchandise.availableForSale);
  return {
    checkoutUrl: hasZeroPricedItem || hasUnavailableItem ? null : cart.checkoutUrl,
    checkoutBlockedReason: hasZeroPricedItem
      ? 'One or more items do not have a confirmed retail price yet.'
      : hasUnavailableItem
        ? 'One or more items in your cart are currently out of stock.'
        : null,
    totalQuantity: cart.totalQuantity,
    cost: cart.cost,
    lines: cart.lines,
  };
}

function clampQty(raw: unknown): number | null {
  const n = typeof raw === 'number' ? raw : parseInt(String(raw ?? ''), 10);
  if (!Number.isInteger(n) || n < 1 || n > 999) return null;
  return n;
}

export async function GET(req: NextRequest) {
  const cartId = req.cookies.get(CART_COOKIE)?.value;
  if (!cartId) {
    return NextResponse.json({ cart: null });
  }
  try {
    const cart = await getCart(cartId);
    if (!cart) {
      const res = NextResponse.json({ cart: null });
      res.cookies.delete(CART_COOKIE);
      return res;
    }
    return NextResponse.json({ cart: sanitizeCart(cart) });
  } catch (err) {
    console.error('Cart GET error:', err instanceof Error ? err.message : err);
    return NextResponse.json({ error: 'Unable to load your cart right now.' }, { status: 502 });
  }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown> = {};
  try {
    const parsed = await req.json();
    if (parsed && typeof parsed === 'object') body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const action = String(body.action || '');
  const existingCartId = req.cookies.get(CART_COOKIE)?.value;

  try {
    if (action === 'add') {
      const merchandiseId = String(body.merchandiseId || '').trim();
      const quantity = clampQty(body.quantity ?? 1);

      if (!VARIANT_GID_RE.test(merchandiseId)) {
        return NextResponse.json({ error: 'Invalid product variant ID.' }, { status: 400 });
      }
      if (!quantity) {
        return NextResponse.json({ error: 'Quantity must be between 1 and 999.' }, { status: 400 });
      }

      // Server-side guard: verify variant exists, is available, and has a real (> 0) price
      const check = await getVariantPriceAndAvailability(merchandiseId);
      if (!check.exists) {
        return NextResponse.json({ error: 'Product variant was not found.' }, { status: 404 });
      }
      if (!check.availableForSale) {
        return NextResponse.json({ error: 'This product variant is currently out of stock.' }, { status: 409 });
      }
      if (!isValidPositivePrice(check.priceAmount)) {
        return NextResponse.json(
          { error: 'Price coming soon — this item cannot be added to the online cart yet.' },
          { status: 409 },
        );
      }

      let result;
      if (existingCartId) {
        result = await addCartLines(existingCartId, [{ merchandiseId, quantity }]);
        // If stored cart expired or is invalid, create a new cart transparently
        if (!result.cart) {
          result = await createCart([{ merchandiseId, quantity }]);
        }
      } else {
        result = await createCart([{ merchandiseId, quantity }]);
      }

      if (result.userErrors.length > 0 && !result.cart) {
        return NextResponse.json({ error: result.userErrors[0].message }, { status: 400 });
      }

      const res = NextResponse.json({
        cart: sanitizeCart(result.cart),
        ...(result.userErrors.length > 0 ? { warning: result.userErrors[0].message } : {}),
      });
      if (result.cart?.id) {
        res.cookies.set(CART_COOKIE, result.cart.id, COOKIE_OPTIONS);
      }
      return res;
    }

    if (action === 'update') {
      if (!existingCartId) {
        return NextResponse.json({ error: 'No active cart found.' }, { status: 404 });
      }
      const lineId = String(body.lineId || '').trim();
      const quantity = clampQty(body.quantity);
      if (!LINE_GID_RE.test(lineId)) {
        return NextResponse.json({ error: 'Invalid cart line ID.' }, { status: 400 });
      }
      if (!quantity) {
        return NextResponse.json({ error: 'Quantity must be between 1 and 999.' }, { status: 400 });
      }

      const result = await updateCartLines(existingCartId, [{ id: lineId, quantity }]);
      if (result.userErrors.length > 0 && !result.cart) {
        return NextResponse.json({ error: result.userErrors[0].message }, { status: 400 });
      }
      return NextResponse.json({ cart: sanitizeCart(result.cart) });
    }

    if (action === 'remove') {
      if (!existingCartId) {
        return NextResponse.json({ error: 'No active cart found.' }, { status: 404 });
      }
      const lineId = String(body.lineId || '').trim();
      if (!LINE_GID_RE.test(lineId)) {
        return NextResponse.json({ error: 'Invalid cart line ID.' }, { status: 400 });
      }

      const result = await removeCartLines(existingCartId, [lineId]);
      if (result.userErrors.length > 0 && !result.cart) {
        return NextResponse.json({ error: result.userErrors[0].message }, { status: 400 });
      }
      return NextResponse.json({ cart: sanitizeCart(result.cart) });
    }

    return NextResponse.json({ error: 'Unsupported cart action.' }, { status: 400 });
  } catch (err) {
    console.error('Cart POST error:', err instanceof Error ? err.message : err);
    return NextResponse.json({ error: 'Unable to update your cart right now.' }, { status: 502 });
  }
}
