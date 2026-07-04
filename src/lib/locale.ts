export type SupportedLocale = 'tr' | 'en';

type LanguagePreference = {
  language: string;
  quality: number;
  order: number;
};

export function detectPreferredLocale(acceptLanguage: string | null): SupportedLocale {
  if (!acceptLanguage) return 'tr';

  const preferences = acceptLanguage
    .split(',')
    .map((entry, order): LanguagePreference => {
      const [tag, ...parameters] = entry.trim().toLowerCase().split(';');
      const qualityParameter = parameters.find(parameter => parameter.trim().startsWith('q='));
      const parsedQuality = qualityParameter ? Number.parseFloat(qualityParameter.split('=')[1]) : 1;

      return {
        language: tag.split('-')[0],
        quality: Number.isFinite(parsedQuality) ? parsedQuality : 0,
        order,
      };
    })
    .sort((a, b) => b.quality - a.quality || a.order - b.order);

  const supportedPreference = preferences.find(({ language }) => language === 'tr' || language === 'en');
  if (supportedPreference?.language === 'tr') return 'tr';
  if (supportedPreference?.language === 'en') return 'en';
  return 'en';
}
