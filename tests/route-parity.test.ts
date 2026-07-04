import { describe, expect, it } from 'vitest';
import { getContent, locales } from '../src/content';
import { itemVisuals } from '../src/content/visuals';
import { getAlternateLocalePath, staticRoutes } from '../src/lib/routes';

describe('v02 localized route manifest', () => {
  it('generates Turkish and English top-level routes', () => {
    expect(staticRoutes).toContain('/tr');
    expect(staticRoutes).toContain('/en');
    expect(staticRoutes).toContain('/tr/cozumler');
    expect(staticRoutes).toContain('/en/cozumler');
    expect(staticRoutes).toContain('/tr/urunler');
    expect(staticRoutes).toContain('/en/urunler');
    expect(staticRoutes).toContain('/tr/sektorler');
    expect(staticRoutes).toContain('/en/sektorler');
  });

  it('generates every localized detail route from content adapters', () => {
    for (const locale of locales) {
      const content = getContent(locale);
      for (const item of content.solutions) expect(staticRoutes).toContain(`/${locale}/cozumler/${item.slug}`);
      for (const item of content.products) expect(staticRoutes).toContain(`/${locale}/urunler/${item.slug}`);
      for (const item of content.sectors) expect(staticRoutes).toContain(`/${locale}/sektorler/${item.slug}`);
    }
  });

  it('does not generate duplicate routes', () => {
    expect(new Set(staticRoutes).size).toBe(staticRoutes.length);
  });

  it('maps localized detail pages to their exact sibling locale routes', () => {
    expect(getAlternateLocalePath('tr', '/tr/cozumler/siparis-yonetimi')).toBe('/en/cozumler/order-management');
    expect(getAlternateLocalePath('en', '/en/urunler/ai-medical-reporting')).toBe('/tr/urunler/yapay-zeka-tibbi-raporlama');
    expect(getAlternateLocalePath('tr', '/tr/sektorler/kurumsal-ofisler')).toBe('/en/sektorler/corporate-offices');
    expect(getAlternateLocalePath('en', '/en/kurumsal')).toBe('/tr/kurumsal');
  });

  it('has an explicit visual mapping for every localized content detail page', () => {
    for (const locale of locales) {
      const content = getContent(locale);
      for (const item of [...content.solutions, ...content.products, ...content.sectors]) {
        expect(itemVisuals[item.slug], `missing visual mapping for ${locale}/${item.slug}`).toBeDefined();
      }
    }
  });
});
