import React from 'react';
import { APLUS_MAP } from '@/lib/data/storefront-config';

interface ProductAPlusProps {
  handle: string;
  altPrefix?: string;
}

export function ProductAPlus({ handle, altPrefix }: ProductAPlusProps) {
  const config = APLUS_MAP[handle];
  if (!config || (!config.w && !config.s)) return null;

  const base = `/assets/img/aplus/${handle}/`;
  const both = Boolean(config.w && config.s);
  const label = altPrefix || handle.replace(/-/g, ' ');

  return (
    <section className={`s apx${both ? ' both' : ''}`} aria-labelledby="aph">
      <div className="wrap">
        <div className="sh">
          <div>
            <h2 id="aph">From the Brand</h2>
          </div>
        </div>
        {config.w ? (
          <div className="apw">
            {Array.from({ length: config.w }, (_, i) => (
              <img
                key={`w-${i}`}
                loading="lazy"
                decoding="async"
                src={`${base}w${i + 1}.jpg`}
                srcSet={`${base}w${i + 1}-sm.jpg 900w, ${base}w${i + 1}.jpg 1600w`}
                sizes="(min-width: 1280px) 1200px, 100vw"
                width={1600}
                height={990}
                alt={`${label} – image ${i + 1}`}
              />
            ))}
          </div>
        ) : null}
        {config.s ? (
          <div className={`aps${config.s === 3 ? ' c3' : ''}`}>
            {Array.from({ length: config.s }, (_, i) => (
              <img
                key={`s-${i}`}
                loading="lazy"
                decoding="async"
                src={`${base}s${i + 1}.jpg`}
                srcSet={`${base}s${i + 1}-sm.jpg 600w, ${base}s${i + 1}.jpg 1000w`}
                sizes="(min-width: 760px) 50vw, 100vw"
                width={1000}
                height={1000}
                alt={`${label} – image ${i + 1}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
