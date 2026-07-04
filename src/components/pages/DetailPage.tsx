import TransitionLink from '@/components/navigation/TransitionLink';
import FaqAccordion from '@/components/content/FaqAccordion';
import VisualImage from '@/components/media/VisualImage';
import BreadcrumbBar from '@/components/navigation/BreadcrumbBar';
import SiblingNavigation from '@/components/navigation/SiblingNavigation';
import StructuredData from '@/components/seo/StructuredData';
import type { ContentPage, Locale } from '@/content';
import { getVisual } from '@/content/visuals';
import type { RouteSection } from '@/lib/routes';

export default function DetailPage({
  locale,
  item,
  base,
  siblings,
}: {
  locale: Locale;
  item: ContentPage;
  base: RouteSection;
  siblings: ContentPage[];
}) {
  const visual = getVisual(item.slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': base === 'urunler' ? 'SoftwareApplication' : 'Service',
    name: item.title,
    description: item.summary,
    provider: {
      '@type': 'Organization',
      name: 'Suntek İleri Teknolojiler A.Ş.',
    },
    areaServed: 'TR',
    inLanguage: locale,
  };

  return (
    <main data-page-ready="true">
      <StructuredData id={`${base}-${item.slug}-jsonld`} data={jsonLd} />
      <BreadcrumbBar locale={locale} section={base} current={item.title} />
      <section className="hero hero-visual">
        <div className="hero-media" aria-hidden="true">
          <VisualImage
            src={visual.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-media-image"
          />
        </div>
        <div className="section-inner">
          <p className="eyebrow">{item.eyebrow}</p>
          <h1>{item.title}</h1>
          <p className="lead">{item.summary}</p>
          <div className="cta-row">
            <TransitionLink className="button" href={`/${locale}/iletisim`}>
              {locale === 'tr' ? 'Projenizi Konuşalım' : 'Discuss Your Project'}
            </TransitionLink>
          </div>
          <p className="visual-label">{visual.label[locale]}</p>
        </div>
      </section>

      <SiblingNavigation locale={locale} base={base} items={siblings} currentSlug={item.slug} visual={visual} />

      <section className="section-inner detail-grid">
        <article className="detail-card visual-slice-card">
          <VisualImage
            src={visual.src}
            alt=""
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="detail-card-media detail-card-media-one"
          />
          <p className="eyebrow">{locale === 'tr' ? 'Operasyonel İhtiyaç' : 'Operational Need'}</p>
          <h2>{locale === 'tr' ? 'Problem' : 'Problem'}</h2>
          <p>{item.problem}</p>
        </article>
        <article className="detail-card visual-slice-card">
          <VisualImage
            src={visual.src}
            alt=""
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="detail-card-media detail-card-media-two"
          />
          <p className="eyebrow">{locale === 'tr' ? 'Yaklaşım' : 'Approach'}</p>
          <h2>{locale === 'tr' ? 'Nasıl ele alıyoruz?' : 'How we approach it'}</h2>
          <p>{item.approach}</p>
        </article>
        <article className="detail-card visual-slice-card">
          <VisualImage
            src={visual.src}
            alt=""
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="detail-card-media detail-card-media-three"
          />
          <h2>{locale === 'tr' ? 'Beklenen çıktılar' : 'Expected outcomes'}</h2>
          <ul>
            {item.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}
          </ul>
        </article>
        <article className="detail-card visual-slice-card">
          <VisualImage
            src={visual.src}
            alt=""
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="detail-card-media detail-card-media-four"
          />
          <h2>{locale === 'tr' ? 'Kapsam' : 'Scope'}</h2>
          <ul>
            {item.capabilities.map(capability => <li key={capability}>{capability}</li>)}
          </ul>
        </article>
      </section>

      <section className="faq">
        <div className="section-inner">
          <h2>{locale === 'tr' ? 'Sık sorulan sorular' : 'Frequently asked questions'}</h2>
          <FaqAccordion answers={item.questions} locale={locale} />
          <p style={{ marginTop: 40 }}>
            <TransitionLink className="button secondary" href={`/${locale}/${base}`}>
              {locale === 'tr' ? 'Listeye dön' : 'Back to list'}
            </TransitionLink>
          </p>
        </div>
      </section>
    </main>
  );
}
