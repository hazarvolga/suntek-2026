import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BreadcrumbBar from '@/components/navigation/BreadcrumbBar';
import StructuredData from '@/components/seo/StructuredData';
import { getContent, isLocale, type Locale } from '@/content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const title = rawLocale === 'tr' ? 'Kurumsal' : 'Corporate';
  const description = rawLocale === 'tr'
    ? "Suntek'in kurumsal yazılım yaklaşımı ve çalışma modeli."
    : 'Suntek corporate software approach and working model.';
  return {
    title,
    description,
    alternates: { canonical: `/${rawLocale}/kurumsal` },
  };
}

export default async function CorporateRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const { site } = getContent(locale);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: locale === 'tr' ? 'Kurumsal' : 'Corporate',
    description: locale === 'tr'
      ? "Suntek'in kurumsal yazılım yaklaşımı ve çalışma modeli."
      : 'Suntek corporate software approach and working model.',
    inLanguage: locale,
    mainEntity: {
      '@type': 'Organization',
      name: 'Suntek İleri Teknolojiler A.Ş.',
      url: 'https://www.suntek.com.tr',
    },
  };

  return (
    <main data-page-ready="true">
      <StructuredData id="corporate-jsonld" data={jsonLd} />
      <BreadcrumbBar locale={locale} current={locale === 'tr' ? 'Kurumsal' : 'Corporate'} />
      <section className="hero">
        <div className="section-inner">
          <p className="eyebrow">{locale === 'tr' ? 'Kurumsal' : 'Corporate'}</p>
          <h1>{locale === 'tr' ? 'Karmaşık süreçleri çalışan sistemlere dönüştürüyoruz.' : 'We turn complex processes into working systems.'}</h1>
          <p className="lead">{locale === 'tr' ? 'Hazır ürünlerin hızını kuruma özel geliştirmenin esnekliğiyle birleştiriyoruz.' : 'We combine the speed of ready products with the flexibility of custom development.'}</p>
        </div>
      </section>
      <section className="grid-section">
        <div className="section-inner">
          <div className="card-grid">
            {site.differentiators.map(item => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
