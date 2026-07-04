import { products as enProducts } from './en/products';
import { sectors as enSectors } from './en/sectors';
import { siteContent as enSiteContent } from './en/site';
import { solutions as enSolutions } from './en/solutions';
import { products as trProducts } from './tr/products';
import { sectors as trSectors } from './tr/sectors';
import { siteContent as trSiteContent } from './tr/site';
import { solutions as trSolutions } from './tr/solutions';
import type { Answer, ContentPage, SiteContent } from './types';

export type Locale = 'tr' | 'en';

export const locales = ['tr', 'en'] as const satisfies readonly Locale[];
export const defaultLocale: Locale = 'tr';

export type LocalizedContent = {
  site: SiteContent;
  solutions: ContentPage[];
  products: ContentPage[];
  sectors: ContentPage[];
};

export const localizedContent: Record<Locale, LocalizedContent> = {
  tr: {
    site: trSiteContent,
    solutions: trSolutions,
    products: trProducts,
    sectors: trSectors,
  },
  en: {
    site: enSiteContent,
    solutions: enSolutions,
    products: enProducts,
    sectors: enSectors,
  },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getContent(locale: Locale): LocalizedContent {
  return localizedContent[locale];
}

export function getLocalizedSection(locale: Locale, section: 'solutions' | 'products' | 'sectors') {
  return localizedContent[locale][section];
}

export function findLocalizedItem(locale: Locale, section: 'solutions' | 'products' | 'sectors', slug: string) {
  return getLocalizedSection(locale, section).find(item => item.slug === slug);
}

export type { Answer, ContentPage, SiteContent };
