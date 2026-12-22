import React from 'react';
import Link from 'next/link';
import { EXTRA_IMAGES } from '@/lib/data/storefront-config';

export function StoryBlock() {
  return (
    <section className="s story">
      <div className="wrap">
        <div className="story-in">
          <div className="story-im">
            <img
              src={`${EXTRA_IMAGES.founders}?width=900`}
              alt="Stefania and Walter, founders of Montone"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="story-t">
            <h2>From a Dubai idea to a made-in-UAE range</h2>
            <p>
              Stefania and Walter founded Montone in Dubai to bring high quality food and ingredients to the
              UAE&apos;s cafés, hotels and restaurants. We started by importing from around the world. Today
              70% of our range is made here in the UAE, and we are working towards becoming a fully made-in-UAE
              company.
            </p>
            <Link className="btn ghost" href="/pages/our-story">
              Read our story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
