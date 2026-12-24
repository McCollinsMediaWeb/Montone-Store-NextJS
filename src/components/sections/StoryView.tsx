'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { EXTRA_IMAGES } from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';

export function StoryView() {
  const router = useRouter();
  const { setMode } = useStore();

  function goTradeHome() {
    setMode('trade');
    router.push('/?view=trade');
  }

  return (
    <>
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Our story</span>
        </nav>
      </div>

      <section className="s" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="story-in">
            <div className="story-im">
              <img
                src={`${EXTRA_IMAGES.founders}?width=1200`}
                alt="Stefania and Walter, founders of Montone"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="story-t">
              <span className="kick">Our story</span>
              <h1>We are Stefania and Walter</h1>
              <p>
                We founded Montone in Dubai with a clear vision: to bring high quality food and ingredients
                to the HoReCa sector in the UAE.
              </p>
              <p>
                In the early stages, our entire range was sourced from international suppliers. As we grew,
                we saw the importance of local production, not only for consistency and freshness, but also
                to support the UAE&apos;s growing community of entrepreneurs and small businesses. Sharing
                this vision, we made the strategic decision to invest in local manufacturing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="growth">
            <div>
              <b>70%</b>
              <span>of our product range is proudly produced in the UAE</span>
            </div>
            <p>
              This milestone reflects our commitment to quality, innovation and the local economy we are
              proud to be part of. Our goal is to become a fully made-in-UAE company.
            </p>
          </div>
        </div>
      </section>

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="vals">
            <div className="val">
              <img src={`${EXTRA_IMAGES.cafe1}?width=700`} alt="Montone speciality blends" loading="lazy" decoding="async" />
              <h3>What we do</h3>
              <p>
                Montone supplies premium food and beverage products to coffee shops, hotels and restaurants
                across the UAE. Our range is curated for the changing needs of the HoReCa industry.
              </p>
            </div>
            <div className="val">
              <img src={`${EXTRA_IMAGES.cafe2}?width=700`} alt="Montone barista milks" loading="lazy" decoding="async" />
              <h3>Our added value</h3>
              <p>We go beyond supply and partner with our clients on their success:</p>
              <ul>
                <li>Menu development and concept support</li>
                <li>Barista training and skill development</li>
                <li>Tailored solutions for HoReCa businesses</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="band">
            <div>
              <h2>Work with Montone</h2>
              <p>Tell us about your café, hotel or restaurant and we will put together a quote for your menu.</p>
            </div>
            <button type="button" className="btn" onClick={goTradeHome}>
              Get a Trade Quote
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
