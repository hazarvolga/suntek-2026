import type { MetadataRoute } from 'next';
import { staticRoutes } from '@/lib/routes';

const siteUrl = 'https://www.suntek.com.tr';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map(route => ({
    url: `${siteUrl}${route}`,
    changeFrequency: 'weekly',
    priority: route === '/tr' || route === '/en' ? 1 : 0.8,
  }));
}
