import VisualImage from '@/components/media/VisualImage';
import TransitionLink from '@/components/navigation/TransitionLink';
import type { ContentPage, Locale } from '@/content';
import type { VisualAsset } from '@/content/visuals';
import { localizedSectionLabels, type RouteSection } from '@/lib/routes';

export default function SiblingNavigation({
  locale,
  base,
  items,
  currentSlug,
  visual,
}: {
  locale: Locale;
  base: RouteSection;
  items: ContentPage[];
  currentSlug?: string;
  visual?: VisualAsset;
}) {
  return (
    <section className="sibling-nav" aria-label={localizedSectionLabels[locale][base]}>
      {visual ? (
        <div className="sibling-nav-media" aria-hidden="true">
          <VisualImage
            src={visual.src}
            alt=""
            fill
            sizes="100vw"
            className="sibling-nav-image"
          />
        </div>
      ) : null}
      <div className="section-inner sibling-nav-inner">
        <p className="eyebrow">{localizedSectionLabels[locale][base]}</p>
        <div className="sibling-list">
          {items.map(item => {
            const active = item.slug === currentSlug;
            return (
              <TransitionLink
                aria-current={active ? 'page' : undefined}
                className="sibling-link"
                href={`/${locale}/${base}/${item.slug}`}
                key={item.slug}
              >
                {item.title}
              </TransitionLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
