'use client';

import React, { useEffect, useState } from 'react';
import type { ProductImage } from '@/lib/shopify/types';
import { IconClose, IconSearch } from '@/components/common/Icons';

interface ProductGalleryProps {
  images: ProductImage[];
  title: string;
}

function sized(url: string, width: number): string {
  if (url.startsWith('/assets/')) return url;
  return `${url}${url.includes('?') ? '&' : '?'}width=${width}`;
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomedIn, setZoomedIn] = useState(false);

  const safeImages = images.length > 0 ? images : [];
  const current = safeImages[active] || safeImages[0];

  useEffect(() => {
    if (!zoomOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setZoomOpen(false);
        setZoomedIn(false);
      } else if (safeImages.length > 1 && e.key === 'ArrowRight') {
        setActive((p) => (p + 1) % safeImages.length);
        setZoomedIn(false);
      } else if (safeImages.length > 1 && e.key === 'ArrowLeft') {
        setActive((p) => (p - 1 + safeImages.length) % safeImages.length);
        setZoomedIn(false);
      }
    }
    document.body.classList.add('scroll-lock');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('scroll-lock');
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomOpen, safeImages.length]);

  if (!current) {
    return (
      <div className="gal">
        <div
          className="main"
          style={{ display: 'grid', placeItems: 'center', minHeight: 340, color: 'var(--mute)' }}
        >
          No image available
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="gal">
        <button
          type="button"
          className="main zoomable"
          onClick={() => {
            setZoomedIn(false);
            setZoomOpen(true);
          }}
          aria-label="Zoom image"
        >
          <img
            src={sized(current.url, 900)}
            alt={current.altText || title}
            fetchPriority="high"
            decoding="async"
          />
          <span className="zhint">
            <IconSearch /> Tap to zoom
          </span>
        </button>

        {safeImages.length > 1 ? (
          <div className="thumbs">
            {safeImages.map((img, i) => (
              <button
                key={`${img.url}-${i}`}
                type="button"
                aria-current={i === active}
                aria-label={`Image ${i + 1}`}
                onClick={() => setActive(i)}
              >
                <img src={sized(img.url, 160)} alt={img.altText || `${title} image ${i + 1}`} />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {zoomOpen ? (
        <div className="layer">
          <div className="zoomv" role="dialog" aria-label={`${title} images`}>
            <div className="zbar">
              <span>
                {active + 1} / {safeImages.length}
              </span>
              <button
                type="button"
                className="ib zx"
                aria-label="Close"
                onClick={() => {
                  setZoomOpen(false);
                  setZoomedIn(false);
                }}
              >
                <IconClose />
              </button>
            </div>
            <div
              className={`zstage${zoomedIn ? ' in' : ''}`}
              onClick={() => setZoomedIn((z) => !z)}
            >
              <img src={sized(current.url, 2000)} alt={current.altText || title} draggable={false} />
            </div>
            {safeImages.length > 1 ? (
              <>
                <button
                  type="button"
                  className="znav prev"
                  aria-label="Previous image"
                  onClick={() => {
                    setActive((p) => (p - 1 + safeImages.length) % safeImages.length);
                    setZoomedIn(false);
                  }}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="znav next"
                  aria-label="Next image"
                  onClick={() => {
                    setActive((p) => (p + 1) % safeImages.length);
                    setZoomedIn(false);
                  }}
                >
                  ›
                </button>
                <div className="zthumbs">
                  {safeImages.map((img, i) => (
                    <button
                      key={`z-${img.url}-${i}`}
                      type="button"
                      aria-current={i === active}
                      aria-label={`Image ${i + 1}`}
                      onClick={() => {
                        setActive(i);
                        setZoomedIn(false);
                      }}
                    >
                      <img src={sized(img.url, 160)} alt="" />
                    </button>
                  ))}
                </div>
              </>
            ) : null}
            <p className="zhelp">{zoomedIn ? 'Tap again to zoom out' : 'Tap the image to zoom in'}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
