'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { HeroSlide } from '@/lib/data/storefront-config';
import { V7 } from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';

interface HeroCarouselProps {
  slides: HeroSlide[];
  useH2?: boolean;
}

export function HeroCarousel({ slides, useH2 = false }: HeroCarouselProps) {
  const { setMode } = useStore();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  const go = (next: number) => setActive(((next % slides.length) + slides.length) % slides.length);

  return (
    <div
      className="hcar"
      data-n={slides.length}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((x, i) => {
        const isActive = i === active;
        const cls = `hs${isActive ? ' on' : ''}${x.dark ? ' dark' : ''}${x.darkAll ? ' darkall' : ''}`;
        return (
          <div key={x.key} className={cls} aria-hidden={!isActive}>
            <picture>
              <source
                media="(min-width: 760px)"
                srcSet={`${V7(`${x.key}-wide-sm`)} 1000w, ${V7(`${x.key}-wide`)} 1942w`}
                sizes="100vw"
              />
              <img
                className="hfg"
                src={V7(`${x.key}-phone`)}
                alt={x.alt}
                fetchPriority={i === 0 && !useH2 ? 'high' : undefined}
                loading={i === 0 && !useH2 ? undefined : 'lazy'}
                decoding="async"
              />
            </picture>
            <div className="ht">
              <div className="ht-in">
                {x.eyebrow ? <span className="hk">{x.eyebrow}</span> : null}
                {i === 0 && !useH2 ? <h1>{x.headline}</h1> : <h2 className="h1">{x.headline}</h2>}
                <p>{x.body}</p>
                <div className="cta">
                  {x.actions.map((a) =>
                    a.action === 'mode-trade' ? (
                      <button
                        key={a.label}
                        type="button"
                        className={`btn${a.ghost ? ' ghost' : ''}`}
                        onClick={() => setMode('trade')}
                      >
                        {a.label}
                      </button>
                    ) : (
                      <Link
                        key={a.label}
                        href={a.href || '/collections/all'}
                        className={`btn${a.ghost ? ' ghost' : ''}`}
                      >
                        {a.label}
                      </Link>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {slides.length > 1 ? (
        <>
          <button
            type="button"
            className="hnav prev"
            onClick={() => go(active - 1)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            type="button"
            className="hnav next"
            onClick={() => go(active + 1)}
            aria-label="Next slide"
          >
            ›
          </button>
          <div className="hdots">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={i === active ? 'on' : ''}
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
