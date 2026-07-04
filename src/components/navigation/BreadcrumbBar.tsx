import TransitionLink from '@/components/navigation/TransitionLink';
import type { Locale } from '@/content';
import { localizedSectionLabels, type RouteSection } from '@/lib/routes';

const homeLabel: Record<Locale, string> = {
  tr: 'Ana Sayfa',
  en: 'Home',
};

export default function BreadcrumbBar({
  locale,
  section,
  current,
}: {
  locale: Locale;
  section?: RouteSection;
  current?: string;
}) {
  return (
    <nav className="breadcrumb-bar" aria-label={locale === 'tr' ? 'Sayfa konumu' : 'Breadcrumb'}>
      <ol className="section-inner breadcrumb-list">
        <li>
          <TransitionLink href={`/${locale}`}>{homeLabel[locale]}</TransitionLink>
        </li>
        {section ? (
          <li>
            <TransitionLink href={`/${locale}/${section}`}>{localizedSectionLabels[locale][section]}</TransitionLink>
          </li>
        ) : null}
        {current ? <li aria-current="page">{current}</li> : null}
      </ol>
    </nav>
  );
}
