import { MetadataRoute } from 'next';
import { siteOrigin } from '../lib/siteContent';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'], // Chặn Bot crawl API nội bộ để tiết kiệm băng thông
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
