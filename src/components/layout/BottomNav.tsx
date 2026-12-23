'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/components/common/StoreProvider';
import { useCart } from '@/components/cart/CartProvider';
import { IconBag, IconCalc, IconCup, IconGrid, IconHome, IconLeaf, IconList } from '@/components/common/Icons';

export function BottomNav() {
  const pathname = usePathname();
  const { isTrade, quote } = useStore();
  const { cart } = useCart();
  const cartCount = cart?.totalQuantity || 0;

  // PDP renders its own sticky add-to-cart bar
  if (pathname.startsWith('/products/')) return null;

  const isHome = pathname === '/';
  const isColl = pathname.startsWith('/collections');
  const isRecipes = pathname.startsWith('/recipes');
  const isStory = pathname.startsWith('/pages/our-story');
  const isPlanner = pathname.startsWith('/pages/order-planner');
  const isQuote = pathname.startsWith('/pages/request-a-quote');
  const isCart = pathname.startsWith('/cart');

  if (isTrade) {
    return (
      <nav className="bnav" aria-label="Quick links" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <Link href="/?view=trade" aria-current={isHome ? 'page' : undefined}>
          <IconHome />Home
        </Link>
        <Link href="/collections/all?view=trade" aria-current={isColl ? 'page' : undefined}>
          <IconGrid />Catalogue
        </Link>
        <Link href="/pages/order-planner" aria-current={isPlanner ? 'page' : undefined}>
          <IconCalc />Planner
        </Link>
        <Link href="/pages/request-a-quote" aria-current={isQuote ? 'page' : undefined}>
          <IconList />Quote list
          {quote.length > 0 ? <span className="badge">{quote.length}</span> : null}
        </Link>
      </nav>
    );
  }

  return (
    <nav className="bnav" aria-label="Quick links" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
      <Link href="/" aria-current={isHome ? 'page' : undefined}>
        <IconHome />Home
      </Link>
      <Link href="/collections/all" aria-current={isColl ? 'page' : undefined}>
        <IconGrid />Shop
      </Link>
      <Link href="/recipes" aria-current={isRecipes ? 'page' : undefined}>
        <IconCup />Recipes
      </Link>
      <Link href="/pages/our-story" aria-current={isStory ? 'page' : undefined}>
        <IconLeaf />Our story
      </Link>
      <Link href="/cart" aria-current={isCart ? 'page' : undefined}>
        <IconBag />Cart
        {cartCount > 0 ? <span className="badge">{cartCount}</span> : null}
      </Link>
    </nav>
  );
}
