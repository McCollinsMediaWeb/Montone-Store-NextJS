import type { Metadata } from 'next';
import React from 'react';
import { QuoteView } from '@/components/sections/QuoteView';

export const metadata: Metadata = {
  title: 'Request a quote | Montone',
  description: 'Send your quote list with your business details. No account needed.',
  robots: { index: false, follow: false },
};

export default function RequestQuotePage() {
  return <QuoteView />;
}
