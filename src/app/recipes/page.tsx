import type { Metadata } from 'next';
import React from 'react';
import { RecipesView } from '@/components/sections/RecipesView';

export const metadata: Metadata = {
  title: 'Recipes | Montone',
  description: 'Drinks and desserts from the Montone kitchen, made with our syrups, pulps, creams and açai.',
};

export default function RecipesPage() {
  return <RecipesView />;
}
