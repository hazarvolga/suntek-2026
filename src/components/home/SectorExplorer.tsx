'use client';

import TransitionLink from '@/components/navigation/TransitionLink';
import { useState } from 'react';
import VisualImage from '@/components/media/VisualImage';
import type { ContentPage, Locale } from '@/content';
import { getVisual } from '@/content/visuals';

export default function SectorExplorer({
  locale,
  sectors,
}: {
  locale: Locale;
  sectors: ContentPage[];
}) {
  const [activeSectorSlug, setActiveSectorSlug] = useState(sectors[0]?.slug ?? '');

  return (
    <section className="sector-explorer">
      <div className="sector-explorer-bg" aria-hidden="true">
        {sectors.map(item => (
          <VisualImage
            key={item.slug}
            src={getVisual(item.slug).src}
            alt=""
            fill
            sizes="100vw"
            className={`sector-explorer-image ${activeSectorSlug === item.slug ? 'is-active' : ''}`}
          />
        ))}
      </div>
      <div className="sector-explorer-overlay" aria-hidden="true" />
      <div className="section-inner sector-explorer-content">
        <h2>{locale === 'tr' ? 'Sektörünüze göre ilerleyin' : 'Explore by sector'}</h2>
        <div className="sector-pill-row">
          {sectors.map(item => (
            <TransitionLink
              aria-label={item.title}
              className={`sector-pill ${activeSectorSlug === item.slug ? 'is-active' : ''}`}
              href={`/${locale}/sektorler/${item.slug}`}
              key={item.slug}
              onFocus={() => setActiveSectorSlug(item.slug)}
              onMouseEnter={() => setActiveSectorSlug(item.slug)}
            >
              {item.title}
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
