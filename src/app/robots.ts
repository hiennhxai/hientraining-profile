import type { MetadataRoute } from 'next';
import { siteOrigin } from '../lib/siteContent';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'OAI-SearchBot',
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Google-Extended',
          'ClaudeBot',
          'Applebot-Extended',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/rss.xml', '/.well-known/ard.json'],
        disallow: ['/api/'],
      },
    ],
    host: siteOrigin,
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
