import type { Metadata, Viewport } from 'next';
import React from 'react';
import { IBM_Plex_Mono, Raleway } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/components/common/StoreProvider';
import { CartProvider } from '@/components/cart/CartProvider';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BottomNav } from '@/components/layout/BottomNav';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-raleway',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  title: 'Montone | Syrups, fruit pulps and sweet creams in the UAE',
  description:
    'Montone supplies syrups, fruit pulps, sweet creams, açai and barista milk across the UAE. Shop for home, or request trade prices for your café, restaurant or hotel.',
  robots: { index: false, follow: false }, // Keep noindex during migration staging
  openGraph: {
    title: 'Montone',
    description: 'Syrups, fruit pulps and sweet creams for UAE cafés and home kitchens.',
    images: ['https://cdn.shopify.com/s/files/1/0949/7814/6604/files/logomain.jpg?width=600'],
  },
  icons: {
    icon: 'https://cdn.shopify.com/s/files/1/0949/7814/6604/files/logomain.jpg?width=64',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${raleway.variable} ${ibmPlexMono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="viewport" id="vp">
          <StoreProvider>
            <CartProvider>
              <div className="site" id="site">
                <Header />
                <main id="main">{children}</main>
                <Footer />
              </div>
              <div id="sticky">
                <BottomNav />
              </div>
              <CartDrawer />
              <WhatsAppFloat />
            </CartProvider>
          </StoreProvider>
        </div>
      </body>
    </html>
  );
}
