import { articleDate } from '../../data/blogTopics';
import { publicPages, seoText, siteName } from '../../lib/seo';
import { getSiteContent, siteOrigin } from '../../lib/siteContent';

export const revalidate = 3600;

function xml(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export async function GET() {
  const { articleEntries } = await getSiteContent();
  const entries = articleEntries.map(([key, article]) => ({ article, path: `/article/${encodeURIComponent(article.slug || key)}`, date: articleDate(article.date) }));
  entries.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const uniqueEntries = new Map(entries.map(entry => [entry.path, entry]));
  const items = Array.from(uniqueEntries.values()).slice(0, 30).map(({ article, path, date }) => {
    const translation = article.vi ?? article.en!;
    const url = xml(new URL(path, siteOrigin).href);
    const pubDate = date ? `<pubDate>${new Date(date).toUTCString()}</pubDate>` : '';
    return `<item><title>${xml(seoText(translation.title))}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${xml(seoText(translation.dek || article.excerpt))}</description>${pubDate}</item>`;
  });

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${xml(`${siteName} | Góc kiến thức`)}</title>
  <link>${xml(`${siteOrigin}/blog`)}</link>
  <description>${xml(publicPages['/blog'].description)}</description>
  <language>vi</language>
  <atom:link href="${xml(`${siteOrigin}/rss.xml`)}" rel="self" type="application/rss+xml" />
  ${items.join('\n  ')}
</channel>
</rss>`;
  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
