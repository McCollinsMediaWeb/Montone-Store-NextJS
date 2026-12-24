'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LOGO_IMG } from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';
import { EMAIL_ADDRESS, PHONE_DISPLAY, PHONE_TEL, WA_DISPLAY, WA_NUMBER } from '@/lib/utils/format';

export function Footer() {
  const { mode } = useStore();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) {
      setMessage('Enter a valid email address.');
      return;
    }
    setSubmitting(true);
    setMessage('Signing you up…');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: v, source: 'footer', mode, website: '' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setMessage(json.error || 'Could not sign you up right now. Please try again later.');
      } else {
        setMessage('Thanks, you’re on the list.');
        setEmail('');
      }
    } catch {
      setMessage('Could not sign you up right now. Please try again later.');
    }
    setSubmitting(false);
  }

  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-brand">
            <span className="logo">
              <img src={LOGO_IMG} alt="Montone" className="logo-img" width={800} height={544} />
            </span>
            <p>
              Syrups, fruit pulps, sweet creams and plant milks for home kitchens and cafés, delivered across
              the UAE.
            </p>
          </div>
          <div className="ft-news">
            <b>Recipes and new launches</b>
            <form className="news" onSubmit={onSubmit} noValidate>
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={submitting}>Join</button>
            </form>
            {message ? (
              <p className="fine" style={{ margin: 0 }}>
                {message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="ft-cols">
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link href="/collections/syrups">Syrups</Link></li>
              <li><Link href="/collections/pulps">Fruit Pulps</Link></li>
              <li><Link href="/collections/creams">Sweet Creams</Link></li>
              <li><Link href="/collections/milk">Plant-Based Milks</Link></li>
              <li><Link href="/collections/all">Shop All</Link></li>
            </ul>
          </div>
          <div>
            <h4>For Cafés</h4>
            <ul>
              <li><Link href="/pages/request-a-quote">Request a Quote</Link></li>
              <li><Link href="/pages/order-planner">Order Planner</Link></li>
              <li><Link href="/collections/venue-cafe">Shop by Venue</Link></li>
            </ul>
          </div>
          <div>
            <h4>Montone</h4>
            <ul>
              <li><Link href="/pages/our-story">Our Story</Link></li>
              <li><Link href="/recipes">Recipes</Link></li>
              <li><Link href="/pages/contact">Contact</Link></li>
              <li><a href="https://montone.ae/policies/shipping-policy" target="_blank" rel="noopener noreferrer">Shipping Policy</a></li>
              <li><a href="https://montone.ae/policies/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4>Talk to Us</h4>
            <ul>
              <li><a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp {WA_DISPLAY}</a></li>
              <li><a href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a></li>
              <li><a href="https://www.instagram.com/montone.ae/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.facebook.com/montoneuae/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://www.linkedin.com/company/montone-uae" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="legal">
          <span>© {new Date().getFullYear()} Montone · Al Quoz Industrial Area 2, Dubai</span>
          <span>Developed by McCollins Media</span>
        </div>
      </div>
    </footer>
  );
}
