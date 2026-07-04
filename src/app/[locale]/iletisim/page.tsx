import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContactForm from '@/components/forms/ContactForm';
import BreadcrumbBar from '@/components/navigation/BreadcrumbBar';
import StructuredData from '@/components/seo/StructuredData';
import { isLocale, type Locale } from '@/content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const title = rawLocale === 'tr' ? 'İletişim' : 'Contact';
  const description = rawLocale === 'tr'
    ? 'Suntek ile proje veya demo görüşmesi planlayın.'
    : 'Plan a project or demo conversation with Suntek.';
  return {
    title,
    description,
    alternates: { canonical: `/${rawLocale}/iletisim` },
  };
}

export default async function ContactRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: locale === 'tr' ? 'İletişim' : 'Contact',
    description: locale === 'tr'
      ? 'Suntek ile proje veya demo görüşmesi planlayın.'
      : 'Plan a project or demo conversation with Suntek.',
    inLanguage: locale,
    mainEntity: {
      '@type': 'Organization',
      name: 'Suntek İleri Teknolojiler A.Ş.',
      url: 'https://www.suntek.com.tr',
      telephone: '+902162322230',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+902162322230',
        contactType: locale === 'tr' ? 'proje ve demo görüşmesi' : 'project and demo consultation',
        areaServed: 'TR',
        availableLanguage: ['tr', 'en'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Küçükbakkalköy Mah. Kocasinan Cad. Selvili Sok, Canan Business Center No:4 K:10 D:68',
        postalCode: '34755',
        addressLocality: 'Ataşehir',
        addressRegion: 'İstanbul',
        addressCountry: 'TR',
      },
    },
  };

  return (
    <main data-page-ready="true">
      <StructuredData id="contact-jsonld" data={jsonLd} />
      <BreadcrumbBar locale={locale} current={locale === 'tr' ? 'İletişim' : 'Contact'} />
      <section className="hero">
        <div className="section-inner">
          <p className="eyebrow">{locale === 'tr' ? 'İletişim' : 'Contact'}</p>
          <h1>{locale === 'tr' ? 'Proje veya demo talebinizi birlikte netleştirelim.' : 'Let’s clarify your project or demo request together.'}</h1>
          <p className="lead">{locale === 'tr' ? 'İhtiyacınızın hazır ürünle mi yoksa kuruma özel yazılım mimarisiyle mi daha hızlı çözüleceğini birlikte değerlendirelim.' : 'Let’s evaluate whether your need is solved faster with a ready product or a custom software architecture.'}</p>
          <ContactForm locale={locale} />
          <div className="detail-grid contact-office-grid">
            <article className="detail-card">
              <p className="eyebrow">{locale === 'tr' ? 'Genel Merkez' : 'Head Office'}</p>
              <h2>Suntek İleri Teknolojiler A.Ş.</h2>
              <p>Küçükbakkalköy Mah. Kocasinan Cad. Selvili Sok, Canan Business Center No:4 K:10 D:68 34755 Ataşehir / İstanbul / Türkiye</p>
              <p>+90 (216) 232 22 30</p>
            </article>
            <article className="detail-card">
              <p className="eyebrow">{locale === 'tr' ? 'Ofis Finans' : 'Finance Office'}</p>
              <h2>Ataşehir / İstanbul</h2>
              <p>Küçükbakkalköy Mah. Kayışdağı Cad Serdar Sok No:2 /8 34755 Ataşehir / İstanbul / Türkiye</p>
              <p>+90 (216) 232 22 30</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
