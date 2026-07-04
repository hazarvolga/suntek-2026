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
    ? 'Operasyonunuza göre geliştirilen uçtan uca yazılım sistemleri.'
    : 'End-to-end software systems designed around your operation.';
  return {
    title: localizedSectionLabels[locale].cozumler,
    description,
    alternates: {
      canonical: `/${locale}/cozumler`,
    },
  };
}

export default async function SolutionsRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const { solutions } = getContent(locale);
  const summary = locale === 'tr'
    ? 'Operasyonunuza göre geliştirilen uçtan uca yazılım sistemleri.'
    : 'End-to-end software systems designed around your operation.';

  return <CollectionPage locale={locale} title={localizedSectionLabels[locale].cozumler} summary={summary} items={solutions} base="cozumler" />;
}
