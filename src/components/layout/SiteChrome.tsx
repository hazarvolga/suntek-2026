'use client';

import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import PageTransition from '@/components/navigation/PageTransition';
import type { Locale } from '@/content';

export default function SiteChrome({
  brand,
  children,
  locale,
}: {
  brand: string;
  children: React.ReactNode;
  locale: Locale;
}) {
  return (
    <PageTransition>
      <Header brand={brand} locale={locale} />
      {children}
      <Footer locale={locale} />
    </PageTransition>
  );
}
