import type { Metadata } from 'next';
import React from 'react';
import { SearchShellView } from '@/components/sections/SearchShellView';

export const metadata: Metadata = {
  title: 'Search | Montone',
};

export default function SearchPage() {
  return <SearchShellView />;
}
