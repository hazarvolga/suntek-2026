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
    ? 'Farklı operasyonların ihtiyaçlarına uygun sektörel çözüm yolları.'
    : 'Sector-specific solution paths for different operational needs.';
  return {
    title: localizedSectionLabels[locale].sektorler,
    description,
    alternates: {
      canonical: `/${locale}/sektorler`,
    },
  };
}

export default async function SectorsRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const { sectors } = getContent(locale);
  const summary = locale === 'tr'
    ? 'Farklı operasyonların ihtiyaçlarına uygun sektörel çözüm yolları.'
    : 'Sector-specific solution paths for different operational needs.';

  return <CollectionPage locale={locale} title={localizedSectionLabels[locale].sektorler} summary={summary} items={sectors} base="sektorler" />;
}
