'use client';

import React from 'react';
import Link from 'next/link';
import { CATEGORIES, LOGO_IMG } from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';
import { useCart } from '@/components/cart/CartProvider';
import { IconBag, IconChev, IconClose, IconList, IconMenu, IconSearch } from '@/components/common/Icons';
import { WA_DISPLAY } from '@/lib/utils/format';

export function Header() {
  const { isTrade, setMode, quote, menuOpen, setMenuOpen } = useStore();
  const { cart, setDrawerOpen } = useCart();
  const count = isTrade ? quote.length : cart?.totalQuantity || 0;

  const ann = isTrade
    ? 'Free delivery across the UAE · Customised quotes · Free samples'
    : 'We deliver everywhere in the UAE';

  const modeSwitch = (
    <>
      <span className="segl">Shopping for</span>
      <button type="button" onClick={() => setMode('home')} aria-pressed={!isTrade}>
        For home
      </button>
      <button type="button" onClick={() => setMode('trade')} aria-pressed={isTrade}>
        For your café
      </button>
    </>
  );

  return (
    <>
      <div className="ann">{ann}</div>
      <header className="hd">
        <div className="wrap" style={{ position: 'relative' }}>
          <div className="hd-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <button
                type="button"
                className="ib menu-btn"
                onClick={() => setMenuOpen(true)}
                aria-label="Menu"
              >
                <IconMenu />
              </button>
              <Link className="logo" href={isTrade ? '/?view=trade' : '/'} aria-label="Montone home">
                <img src={LOGO_IMG} alt="Montone" className="logo-img" width={800} height={544} />
              </Link>
            </div>

            <nav className="nav" aria-label="Main">
              {isTrade ? (
                <>
                  <Link href="/collections/all?view=trade">Catalogue</Link>
                  <Link href="/collections/venue-cafe">Shop by venue</Link>
                  <Link href="/pages/order-planner">Order planner</Link>
                  <Link href="/?view=trade#how">How quotes work</Link>
                  <Link href="/pages/our-story?view=trade">Our story</Link>
                </>
              ) : (
                <>
                  <Link href="/collections/all">Shop all</Link>
                  <Link href="/collections/syrups">Syrups</Link>
                  <Link href="/collections/pulps">Fruit pulps</Link>
                  <Link href="/collections/creams">Sweet creams</Link>
                  <Link className="nav-x" href="/collections/acai">Açai</Link>
                  <Link className="nav-x" href="/collections/milk">Plant-based milks</Link>
                  <Link href="/recipes">Recipes</Link>
                  <Link href="/pages/our-story">Our story</Link>
                </>
              )}
            </nav>

            <div className="icons">
              <div className="seg modesm" role="group" aria-label="Who are you buying for?">
                {modeSwitch}
              </div>
              <Link className="ib" href="/search" aria-label="Search">
                <IconSearch />
              </Link>
              {isTrade ? (
                <Link className="ib" href="/pages/request-a-quote" aria-label="Quote list">
                  <IconList />
                  {count > 0 ? <span className="badge">{count}</span> : null}
                </Link>
              ) : (
                <button
                  type="button"
                  className="ib"
                  aria-label="Cart"
                  onClick={() => setDrawerOpen(true)}
                >
                  <IconBag />
                  {count > 0 ? <span className="badge">{count}</span> : null}
                </button>
              )}
            </div>
          </div>

          <div className="modebar" role="group" aria-label="Who are you buying for?">
            {modeSwitch}
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="layer">
          <div className="scrim" onClick={() => setMenuOpen(false)} />
          <aside className="drawer left" aria-label="Menu">
            <div className="dh">
              <span className="logo" style={{ width: 120 }}>
                <img src={LOGO_IMG} alt="Montone" className="logo-img" width={800} height={544} />
              </span>
              <button type="button" className="ib" onClick={() => setMenuOpen(false)} aria-label="Close">
                <IconClose />
              </button>
            </div>
            <div className="db">
              <div className="seg" style={{ justifySelf: 'start' }}>
                <button type="button" onClick={() => setMode('home')} aria-pressed={!isTrade}>
                  For home
                </button>
                <button type="button" onClick={() => setMode('trade')} aria-pressed={isTrade}>
                  For your café
                </button>
              </div>
              <div className="menu-l">
                {isTrade ? (
                  <>
                    <Link href="/collections/all?view=trade" onClick={() => setMenuOpen(false)}>Catalogue<IconChev /></Link>
                    <Link href="/collections/venue-cafe" onClick={() => setMenuOpen(false)}>Shop by venue<IconChev /></Link>
                    <Link href="/pages/order-planner" onClick={() => setMenuOpen(false)}>Order planner<IconChev /></Link>
                    <Link href="/pages/request-a-quote" onClick={() => setMenuOpen(false)}>
                      Quote list{quote.length ? ` (${quote.length})` : ''}<IconChev />
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/collections/all" onClick={() => setMenuOpen(false)}>Shop all<IconChev /></Link>
                    <Link href="/collections/for-coffee" onClick={() => setMenuOpen(false)}>Shop by purpose<IconChev /></Link>
                    <Link href="/collections/brand-montone" onClick={() => setMenuOpen(false)}>Brands<IconChev /></Link>
                  </>
                )}
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.key}
                    href={isTrade ? `/collections/${c.key}?view=trade` : `/collections/${c.key}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {c.name}
                    <IconChev />
                  </Link>
                ))}
                <Link href="/recipes" onClick={() => setMenuOpen(false)}>Recipes<IconChev /></Link>
                <Link href="/pages/our-story" onClick={() => setMenuOpen(false)}>Our story<IconChev /></Link>
                <Link href="/pages/contact" onClick={() => setMenuOpen(false)}>Contact<IconChev /></Link>
              </div>
              <div className="box">
                <b>Need help choosing?</b>
                <span className="muted" style={{ fontSize: 13.5 }}>WhatsApp {WA_DISPLAY}</span>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
