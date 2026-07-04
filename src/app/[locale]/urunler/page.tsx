import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CollectionPage from '@/components/pages/CollectionPage';
import { getContent, isLocale, locales, type Locale } from '@/content';
import { localizedSectionLabels } from '@/lib/routes';

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale as Locale;
  const description = locale === 'tr'
    ? 'Daha hızlı devreye alınabilen hazır yazılım ürünleri.'
    : 'Ready software products that can be launched faster.';
  return {
    title: localizedSectionLabels[locale].urunler,
    description,
    alternates: {
      canonical: `/${locale}/urunler`,
    },
  };
}

export default async function ProductsRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const { products } = getContent(locale);
  const summary = locale === 'tr'
    ? 'Daha hızlı devreye alınabilen hazır yazılım ürünleri.'
    : 'Ready software products that can be launched faster.';

  return <CollectionPage locale={locale} title={localizedSectionLabels[locale].urunler} summary={summary} items={products} base="urunler" />;
}
