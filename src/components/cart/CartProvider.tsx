'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { CartLine, MoneyV2 } from '@/lib/shopify/types';

export interface ClientCart {
  checkoutUrl: string | null;
  checkoutBlockedReason: string | null;
  totalQuantity: number;
  cost: {
    subtotalAmount: MoneyV2;
    totalAmount: MoneyV2;
    totalTaxAmount: MoneyV2 | null;
  };
  lines: CartLine[];
}

interface CartContextValue {
  cart: ClientCart | null;
  loading: boolean;
  mutating: boolean;
  error: string | null;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  refreshCart: () => Promise<void>;
  addItem: (merchandiseId: string, quantity?: number) => Promise<boolean>;
  updateItem: (lineId: string, quantity: number) => Promise<boolean>;
  removeItem: (lineId: string) => Promise<boolean>;
  clearError: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ClientCart | null>(null);
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch('/api/cart', { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Unable to load your cart.');
        return;
      }
      setCart(data.cart || null);
      setError(null);
    } catch {
      setError('Unable to load your cart.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const mutate = useCallback(
    async (payload: Record<string, unknown>, openDrawerOnSuccess = false): Promise<boolean> => {
      setMutating(true);
      setError(null);
      try {
        const res = await fetch('/api/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Could not update your cart.');
          return false;
        }
        setCart(data.cart || null);
        if (data.warning) setError(data.warning);
        if (openDrawerOnSuccess) setDrawerOpen(true);
        return true;
      } catch {
        setError('Could not update your cart. Please try again.');
        return false;
      } finally {
        setMutating(false);
      }
    },
    [],
  );

  const addItem = useCallback(
    (merchandiseId: string, quantity = 1) =>
      mutate({ action: 'add', merchandiseId, quantity }, true),
    [mutate],
  );

  const updateItem = useCallback(
    (lineId: string, quantity: number) =>
      mutate({ action: 'update', lineId, quantity }, false),
    [mutate],
  );

  const removeItem = useCallback(
    (lineId: string) => mutate({ action: 'remove', lineId }, false),
    [mutate],
  );

  const clearError = useCallback(() => setError(null), []);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        mutating,
        error,
        drawerOpen,
        setDrawerOpen,
        refreshCart,
        addItem,
        updateItem,
        removeItem,
        clearError,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
