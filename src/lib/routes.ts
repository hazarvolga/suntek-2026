import { getContent, locales, type Locale } from '@/content';

export type RouteSection = 'cozumler' | 'urunler' | 'sektorler';

export const sectionToContentKey = {
  cozumler: 'solutions',
  urunler: 'products',
  sektorler: 'sectors',
} as const;

export const localizedSectionLabels: Record<Locale, Record<RouteSection, string>> = {
  tr: {
    cozumler: 'Çözümler',
    urunler: 'Ürünler',
    sektorler: 'Sektörler',
  },
  en: {
    cozumler: 'Solutions',
    urunler: 'Products',
    sektorler: 'Sectors',
  },
};

export function getStaticRoutes() {
  return locales.flatMap(locale => {
    const content = getContent(locale);
    return [
      `/${locale}`,
      `/${locale}/cozumler`,
      ...content.solutions.map(item => `/${locale}/cozumler/${item.slug}`),
      `/${locale}/urunler`,
      ...content.products.map(item => `/${locale}/urunler/${item.slug}`),
      `/${locale}/sektorler`,
      ...content.sectors.map(item => `/${locale}/sektorler/${item.slug}`),
      `/${locale}/kurumsal`,
      `/${locale}/iletisim`,
    ];
  });
}

export const staticRoutes = getStaticRoutes();

const slugPairs: Record<RouteSection, Array<{ tr: string; en: string }>> = {
  cozumler: [
    { tr: 'siparis-yonetimi', en: 'order-management' },
    { tr: 'yapay-zeka-uygulamalari', en: 'ai-applications' },
    { tr: 'mobil-uygulama-gelistirme', en: 'mobile-app-development' },
    { tr: 'digital-signage', en: 'digital-signage' },
    { tr: 'toplanti-odasi-rezervasyonu', en: 'meeting-room-reservation' },
    { tr: 'harita-tabanli-uygulamalar', en: 'map-based-applications' },
    { tr: 'lojistik-dagitim', en: 'logistics-distribution' },
  ],
  urunler: [
    { tr: 'yapay-zeka-tibbi-raporlama', en: 'ai-medical-reporting' },
    { tr: 'plaka-tanima-otopark-yonetimi', en: 'license-plate-parking-management' },
  ],
  sektorler: [
    { tr: 'saglik', en: 'healthcare' },
    { tr: 'lojistik-kargo', en: 'logistics-cargo' },
    { tr: 'perakende-kurumsal-alanlar', en: 'retail-corporate-spaces' },
    { tr: 'kurumsal-ofisler', en: 'corporate-offices' },
    { tr: 'otopark-guvenlik', en: 'parking-security' },
  ],
};

function isRouteSection(value: string): value is RouteSection {
  return value === 'cozumler' || value === 'urunler' || value === 'sektorler';
}

export function getAlternateLocalePath(locale: Locale, pathname: string) {
  const targetLocale: Locale = locale === 'tr' ? 'en' : 'tr';
  const [, currentLocale, section, slug] = pathname.split('/');
  if (currentLocale !== locale) return `/${targetLocale}`;
  if (!section) return `/${targetLocale}`;
  if (!slug) return `/${targetLocale}/${section}`;
  if (!isRouteSection(section)) return `/${targetLocale}/${section}`;

  const pair = slugPairs[section].find(candidate => candidate[locale] === slug);
  return `/${targetLocale}/${section}/${pair?.[targetLocale] ?? slug}`;
}
