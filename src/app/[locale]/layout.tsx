import { notFound } from 'next/navigation';
import SiteLayout from '@/components/layout/SiteLayout';
import { isLocale, locales, type Locale } from '@/content';

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;

  return (
    <SiteLayout locale={locale}>
      {children}
    </SiteLayout>
  );
}
