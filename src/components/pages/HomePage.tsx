import TransitionLink from '@/components/navigation/TransitionLink';
import SectorExplorer from '@/components/home/SectorExplorer';
import VisualImage from '@/components/media/VisualImage';
import StructuredData from '@/components/seo/StructuredData';
import type { Locale } from '@/content';
import { getContent } from '@/content';
import { getVisual, operationsVisual } from '@/content/visuals';

export default function HomePage({ locale }: { locale: Locale }) {
  const { site, solutions, products, sectors } = getContent(locale);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Suntek İleri Teknolojiler A.Ş.',
    url: 'https://www.suntek.com.tr',
    description: site.hero.summary,
    sameAs: [],
  };
  const featureCards = locale === 'tr'
    ? [
      {
        eyebrow: '01 / Özel Geliştirme',
        title: 'İşinize göre tasarlanan sistemler',
        summary: 'Analizden entegrasyona, operasyonunuza göre geliştirilen uçtan uca çözümler.',
      },
      {
        eyebrow: '02 / Hazır Ürünler',
        title: 'Daha hızlı devreye alınan çözümler',
        summary: 'Tıbbi raporlama ve otopark yönetimi için hazır ürünler.',
      },
    ]
    : [
      {
        eyebrow: '01 / Custom Development',
        title: 'Systems designed around your business',
        summary: 'End-to-end solutions developed around your operation, from analysis to integration.',
      },
      {
        eyebrow: '02 / Ready Products',
        title: 'Solutions launched faster',
        summary: 'Ready products for medical reporting and parking management operations.',
      },
    ];

  return (
    <main data-page-ready="true">
      <StructuredData id="organization-jsonld" data={jsonLd} />
      <section className="hero hero-visual">
        <div className="hero-media" aria-hidden="true">
          <VisualImage
            src={operationsVisual.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-media-image"
          />
        </div>
        <div className="section-inner">
          <p className="eyebrow">{site.hero.eyebrow}</p>
          <h1>{site.hero.title}</h1>
          <p className="lead">{site.hero.summary}</p>
          <div className="cta-row">
            <TransitionLink className="button" href={`/${locale}/iletisim?intent=project`}>{site.primaryCta}</TransitionLink>
            <TransitionLink className="button secondary" href={`/${locale}/iletisim?intent=demo`}>{site.secondaryCta}</TransitionLink>
          </div>
        </div>
      </section>

      <section className="feature-strip">
        <div className="section-inner feature-strip-inner">
          {featureCards.map(card => (
            <article className="feature-strip-card" key={card.eyebrow}>
              <p className="eyebrow">{card.eyebrow}</p>
              <h2>{card.title}</h2>
              <p>{card.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid-section">
        <div className="section-inner">
          <p className="eyebrow">{locale === 'tr' ? 'Uzmanlık Alanları' : 'Expertise Areas'}</p>
          <h2>{locale === 'tr' ? 'Süreçten çalışan sisteme.' : 'From process to working system.'}</h2>
          <div className="card-grid" style={{ marginTop: 40 }}>
            {solutions.map(item => (
              <TransitionLink className="card" key={item.slug} href={`/${locale}/cozumler/${item.slug}`}>
                <VisualImage
                  src={getVisual(item.slug).src}
                  alt=""
                  fill
                  sizes="(max-width: 860px) 100vw, 33vw"
                  className="card-media"
                />
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <section className="grid-section">
        <div className="section-inner">
          <h2>{locale === 'tr' ? 'Hazır ürünler' : 'Ready products'}</h2>
          <div className="card-grid" style={{ marginTop: 40 }}>
            {products.map(item => (
              <TransitionLink className="card" key={item.slug} href={`/${locale}/urunler/${item.slug}`}>
                <VisualImage
                  src={getVisual(item.slug).src}
                  alt=""
                  fill
                  sizes="(max-width: 860px) 100vw, 33vw"
                  className="card-media"
                />
                <p className="eyebrow">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <SectorExplorer locale={locale} sectors={sectors} />
    </main>
  );
}
