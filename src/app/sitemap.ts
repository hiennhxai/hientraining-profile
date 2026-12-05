import type { MetadataRoute } from 'next';
import { getSiteContent, siteOrigin } from '../lib/siteContent';
import { publicPages } from '../lib/seo';
import { articleDate, blogTopics } from '../data/blogTopics';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { courses, services, articleEntries } = await getSiteContent();

  const articleDates = articleEntries
    .map(([, article]) => articleDate(article.date))
    .filter((d): d is string => Boolean(d))
    .sort((a, b) => b.localeCompare(a));

  const latestContentDate = articleDates[0] || '2026-11-27';
  const seenUrls = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const addEntry = (
    path: string,
    options: {
      lastModified?: string;
      changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency'];
      priority?: number;
    }
  ) => {
    const url = new URL(path, siteOrigin).href;
    if (seenUrls.has(url)) return;
    seenUrls.add(url);
    entries.push({
      url,
      lastModified: options.lastModified || latestContentDate,
      changeFrequency: options.changeFrequency,
      priority: options.priority,
    });
  };

  for (const path of Object.keys(publicPages)) {
    const isHome = path === '/';
    const isPrivacy = path === '/quyen-rieng-tu';
    const isPrimary = ['/courses', '/services', '/blog', '/about', '/resources'].includes(path);
    addEntry(path, {
      lastModified: latestContentDate,
      changeFrequency: isPrivacy ? 'yearly' : isHome || isPrimary ? 'weekly' : 'monthly',
      priority: isHome ? 1.0 : isPrivacy ? 0.3 : isPrimary ? 0.9 : 0.8,
    });
  }

  for (const topic of blogTopics) {
    addEntry(`/blog/chu-de/${topic.slug}`, {
      lastModified: latestContentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  for (const course of courses) {
    addEntry(`/course/${encodeURIComponent(course.id)}`, {
      lastModified: latestContentDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  }

  for (const service of services) {
    addEntry(`/service/${encodeURIComponent(service.id)}`, {
      lastModified: latestContentDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  }

  for (const [key, article] of articleEntries) {
    addEntry(`/article/${encodeURIComponent(article.slug || key)}`, {
      lastModified: articleDate(article.date) || latestContentDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  }

  return entries;
}
