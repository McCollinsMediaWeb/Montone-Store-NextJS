import type { Metadata } from 'next';
import React from 'react';
import { StoryView } from '@/components/sections/StoryView';

export const metadata: Metadata = {
  title: 'Our story | Montone',
  description: 'Stefania and Walter founded Montone in Dubai to bring quality ingredients to UAE cafés, hotels and restaurants.',
};

export default function OurStoryPage() {
  return <StoryView />;
}
