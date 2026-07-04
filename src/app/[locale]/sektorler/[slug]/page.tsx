import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DetailPage from '@/components/pages/DetailPage';
import { findLocalizedItem, getContent, isLocale, locales, type Locale } from '@/content';

export function generateStaticParams() {
  return locales.flatMap(locale => getContent(locale).sectors.map(item => ({ locale, slug: item.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const item = findLocalizedItem(rawLocale, 'sectors', slug);
  if (!item) return {};
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: {
      canonical: `/${rawLocale}/sektorler/${item.slug}`,
    },
  };
}

export default async function SectorDetailRoute({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const item = findLocalizedItem(locale, 'sectors', slug);
  if (!item) notFound();
  return <DetailPage locale={locale} item={item} base="sektorler" siblings={getContent(locale).sectors} />;
}
