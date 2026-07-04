import SiteChrome from '@/components/layout/SiteChrome';
import { getContent, type Locale } from '@/content';

export default function SiteLayout({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const content = getContent(locale);

  return (
    <div className="site-shell">
      <SiteChrome brand={content.site.brand} locale={locale}>
        {children}
      </SiteChrome>
    </div>
  );
}
