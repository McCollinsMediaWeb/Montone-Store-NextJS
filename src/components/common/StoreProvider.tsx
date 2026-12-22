'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { QuoteItem, StoreMode } from '@/lib/shopify/types';

interface StoreContextValue {
  mode: StoreMode;
  isTrade: boolean;
  setMode: (mode: StoreMode) => void;
  quote: QuoteItem[];
  addQuoteItem: (item: Omit<QuoteItem, 'cases'>, cases?: number) => void;
  updateQuoteCases: (id: string, delta: number) => void;
  removeQuoteItem: (id: string) => void;
  clearQuote: () => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const QUOTE_KEY = 'mt-quote-v2';
const MODE_KEY = 'mt-mode';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [mode, setModeState] = useState<StoreMode>('home');
  const [quote, setQuote] = useState<QuoteItem[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Sync mode from URL query / path / localStorage (client-side so SSR is never bailed out)
  useEffect(() => {
    const viewParam = new URLSearchParams(window.location.search).get('view');
    if (viewParam === 'trade') {
      setModeState('trade');
      try { localStorage.setItem(MODE_KEY, JSON.stringify('trade')); } catch {}
      return;
    }
    if (viewParam === 'home') {
      setModeState('home');
      try { localStorage.setItem(MODE_KEY, JSON.stringify('home')); } catch {}
      return;
    }
    if (
      pathname.startsWith('/pages/request-a-quote') ||
      pathname.startsWith('/pages/order-planner') ||
      pathname.startsWith('/collections/venue-')
    ) {
      setModeState('trade');
      return;
    }
    if (pathname === '/') {
      try {
        const stored = localStorage.getItem(MODE_KEY);
        if (stored && JSON.parse(stored) === 'trade') {
          setModeState('trade');
          return;
        }
      } catch {}
    }
    setModeState('home');
  }, [pathname]);

  // Hydrate quote list from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(QUOTE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setQuote(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(QUOTE_KEY, JSON.stringify(quote));
    } catch {}
  }, [quote]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    const id = window.setTimeout(() => setToast(null), 2000);
    return () => window.clearTimeout(id);
  }, []);

  const setMode = useCallback(
    (next: StoreMode) => {
      setModeState(next);
      setMenuOpen(false);
      try { localStorage.setItem(MODE_KEY, JSON.stringify(next)); } catch {}
      if (
        next === 'home' &&
        (pathname.startsWith('/pages/request-a-quote') ||
          pathname.startsWith('/pages/order-planner') ||
          pathname.startsWith('/collections/venue-'))
      ) {
        router.push('/');
        return;
      }
      const params = new URLSearchParams(window.location.search);
      if (next === 'trade') {
        params.set('view', 'trade');
      } else {
        params.delete('view');
      }
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [pathname, router],
  );

  const addQuoteItem = useCallback((item: Omit<QuoteItem, 'cases'>, cases = 1) => {
    setQuote((prev) => {
      const existing = prev.find((x) => x.id === item.id);
      if (existing) {
        return prev.map((x) => (x.id === item.id ? { ...x, cases: x.cases + cases } : x));
      }
      return [...prev, { ...item, cases }];
    });
  }, []);

  const updateQuoteCases = useCallback((id: string, delta: number) => {
    setQuote((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, cases: x.cases + delta } : x))
        .filter((x) => x.cases > 0),
    );
  }, []);

  const removeQuoteItem = useCallback((id: string) => {
    setQuote((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const clearQuote = useCallback(() => setQuote([]), []);

  return (
    <StoreContext.Provider
      value={{
        mode,
        isTrade: mode === 'trade',
        setMode,
        quote,
        addQuoteItem,
        updateQuoteCases,
        removeQuoteItem,
        clearQuote,
        menuOpen,
        setMenuOpen,
        toast,
        showToast,
      }}
    >
      {children}
      {toast ? (
        <div className="layer">
          <div className="toast" role="status">
            {toast}
          </div>
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
