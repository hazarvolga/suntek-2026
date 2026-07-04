import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DetailPage from '@/components/pages/DetailPage';
import { findLocalizedItem, getContent, isLocale, locales, type Locale } from '@/content';

export function generateStaticParams() {
  return locales.flatMap(locale => getContent(locale).products.map(item => ({ locale, slug: item.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const item = findLocalizedItem(rawLocale, 'products', slug);
  if (!item) return {};
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: {
      canonical: `/${rawLocale}/urunler/${item.slug}`,
    },
  };
}

export default async function ProductDetailRoute({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const item = findLocalizedItem(locale, 'products', slug);
  if (!item) notFound();
  return <DetailPage locale={locale} item={item} base="urunler" siblings={getContent(locale).products} />;
}
