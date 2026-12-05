import type { MetadataRoute } from 'next';
import { getSiteContent, siteOrigin } from '../lib/siteContent';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { courses, services, articleEntries } = await getSiteContent();
  const paths = new Set([
    '/', '/about', '/courses', '/resources', '/services', '/projects', '/blog', '/contact',
    ...courses.map(course => `/course/${encodeURIComponent(course.id)}`),
    ...services.map(service => `/service/${encodeURIComponent(service.id)}`),
    ...articleEntries.map(([key, article]) => `/article/${encodeURIComponent(article.slug || key)}`),
  ]);

  return [...paths].map(path => ({ url: new URL(path, siteOrigin).href }));
}
