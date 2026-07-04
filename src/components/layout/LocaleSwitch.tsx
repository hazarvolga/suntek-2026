'use client';

import TransitionLink from '@/components/navigation/TransitionLink';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/content';
import { getAlternateLocalePath } from '@/lib/routes';

export default function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const alternateHref = getAlternateLocalePath(locale, pathname);

  return (
    <TransitionLink className="locale-switch" href={alternateHref}>
      {locale === 'tr' ? 'EN' : 'TR'}
    </TransitionLink>
  );
}
