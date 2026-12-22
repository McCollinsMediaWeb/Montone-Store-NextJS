import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { IconChat } from '@/components/common/Icons';
import { EMAIL_ADDRESS, PHONE_DISPLAY, PHONE_TEL, WA_DISPLAY, waLink } from '@/lib/utils/format';

export const metadata: Metadata = {
  title: 'Contact | Montone',
  description: 'Reach Montone on WhatsApp, phone, email or visit our Al Quoz warehouse in Dubai.',
};

export default function ContactPage() {
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Montone, Al Quoz Industrial Area 2, Street 17a, Warehouse C17, Dubai');

  return (
    <div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Contact</span>
      </nav>
      <div className="lhead">
        <h1>Contact us</h1>
        <p className="muted">
          We&apos;d love to hear from you, whether you&apos;re ordering for home, running a café, or have a
          product you&apos;d like to work on with us.
        </p>
      </div>
      <div className="contact">
        <div className="cbox">
          <h3>WhatsApp</h3>
          <p>The fastest way to reach us for orders and quotes.</p>
          <a className="btn wa" href={waLink('Hello Montone')} target="_blank" rel="noopener noreferrer">
            <IconChat /> {WA_DISPLAY}
          </a>
        </div>
        <div className="cbox">
          <h3>Call or email</h3>
          <p>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <br />
            <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
          </p>
          <p className="muted">9 am to 6 pm, Monday to Saturday</p>
        </div>
        <div className="cbox">
          <h3>Visit</h3>
          <p>
            Al Quoz Industrial Area 2
            <br />
            Street 17a, Warehouse C17
            <br />
            Dubai, UAE
          </p>
          <a className="link" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </div>
        <div className="cbox">
          <h3>Follow us</h3>
          <p>
            <a className="link" href="https://www.instagram.com/montone.ae/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <br />
            <a className="link" href="https://www.facebook.com/montoneuae/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <br />
            <a className="link" href="https://www.linkedin.com/company/montone-uae" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </p>
        </div>
      </div>
    </div>
  );
}
