import TransitionLink from '@/components/navigation/TransitionLink';
import VisualImage from '@/components/media/VisualImage';
import BreadcrumbBar from '@/components/navigation/BreadcrumbBar';
import StructuredData from '@/components/seo/StructuredData';
import type { ContentPage, Locale } from '@/content';
import { getCollectionVisual, getVisual } from '@/content/visuals';
import type { RouteSection } from '@/lib/routes';

export default function CollectionPage({
  locale,
  title,
  summary,
  items,
  base,
}: {
  locale: Locale;
  title: string;
  summary: string;
  items: ContentPage[];
  base: RouteSection;
}) {
  const collectionVisual = getCollectionVisual(base);
  const siteUrl = 'https://www.suntek.com.tr';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    description: summary,
    inLanguage: locale,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      description: item.summary,
      url: `${siteUrl}/${locale}/${base}/${item.slug}`,
    })),
  };

  return (
    <main data-page-ready="true">
      <StructuredData id={`${base}-collection-jsonld`} data={jsonLd} />
      <BreadcrumbBar locale={locale} section={base} />
      <section className="hero hero-visual">
        <div className="hero-media" aria-hidden="true">
          <VisualImage
            src={collectionVisual.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-media-image"
          />
        </div>
        <div className="section-inner">
          <h1>{title}</h1>
          <p className="lead">{summary}</p>
          <p className="visual-label">{collectionVisual.label[locale]}</p>
        </div>
      </section>
      <section className="grid-section">
        <div className="section-inner">
          <div className="card-grid">
            {items.map(item => (
              <TransitionLink key={item.slug} href={`/${locale}/${base}/${item.slug}`} className="card">
                <VisualImage
                  src={getVisual(item.slug).src}
                  alt=""
                  fill
                  sizes="(max-width: 860px) 100vw, 33vw"
                  className="card-media"
                />
                <p className="eyebrow">{item.eyebrow}</p>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
