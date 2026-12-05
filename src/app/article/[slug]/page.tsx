import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd } from '../../../components/JsonLd';
import { articleDate, relatedArticles } from '../../../data/blogTopics';
import { getArticleGeoData } from '../../../data/articleGeoEnrichments';
import { breadcrumb, faqSchema, organizationId, pageMetadata, personId, seoImage, seoText } from '../../../lib/seo';
import { findArticle, getSiteContent, siteOrigin } from '../../../lib/siteContent';
import ArticlePageClient from './ArticlePageClient';

type ArticlePageProps = { params: Promise<{ slug: string }> };

function estimateWordCount(
  translation: { body?: any[]; blocks?: any[]; dek?: string; quickAnswer?: string; faqs?: { question: string; answer: string }[] },
  geo?: { quickAnswer?: string; faqs?: { question: string; answer: string }[]; comparisonTable?: { caption: string; headers: string[]; rows: string[][] } }
) {
  const chunks: string[] = [translation.dek || '', translation.quickAnswer || geo?.quickAnswer || ''];
  for (const b of translation.body || []) {
    if (typeof b.c === 'string') chunks.push(b.c);
    if (Array.isArray(b.items)) {
      for (const it of b.items) {
        if (typeof it === 'string') chunks.push(it);
      }
    }
  }
  for (const b of translation.blocks || []) {
    if (typeof b.content === 'string') chunks.push(b.content);
    if (Array.isArray(b.items)) chunks.push(...b.items.filter((x: unknown): x is string => typeof x === 'string'));
  }
  for (const f of translation.faqs || geo?.faqs || []) {
    chunks.push(f.question, f.answer);
  }
  if (geo?.comparisonTable) {
    chunks.push(geo.comparisonTable.caption, ...geo.comparisonTable.headers, ...geo.comparisonTable.rows.flat());
  }
  const plain = seoText(chunks.join(' '));
  return plain ? plain.split(/\s+/).length : undefined;
}

async function getArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) notFound();
  const translation = article.vi ?? article.en!;
  const canonicalSlug = article.slug || slug;
  const path = `/article/${encodeURIComponent(canonicalSlug)}`;
  const title = seoText(translation.title);
  const description = seoText(translation.dek || article.excerpt) || title;
  const image = seoImage(translation.coverImage || article.coverImage);
  const date = articleDate(article.date);
  const cleanTags = (article.tags || []).map(tag => tag.replace(/^#/, '').trim()).filter(Boolean);
  const geo = getArticleGeoData(canonicalSlug);
  const faqs = translation.faqs && translation.faqs.length > 0 ? translation.faqs : (geo?.faqs || []);
  const wordCount = estimateWordCount(translation, geo);

  return { article, slug, canonicalSlug, path, title, description, image, date, cleanTags, faqs, wordCount };
}

export async function generateMetadata(props: ArticlePageProps) {
  const { path, title, description, image, date, cleanTags } = await getArticlePage(props);
  return pageMetadata({
    path,
    title,
    description,
    image,
    keywords: cleanTags,
    article: {
      publishedTime: date,
      modifiedTime: date,
      authors: ['Nguyễn Hồng Xuân Hiến'],
      tags: cleanTags,
    },
  });
}

export default async function ArticlePage(props: ArticlePageProps) {
  const { article, slug, canonicalSlug, path, title, description, image, date, cleanTags, faqs, wordCount } = await getArticlePage(props);
  if (article.slug && article.slug !== slug) permanentRedirect(path);
  const { articleEntries } = await getSiteContent();
  const url = new URL(path, siteOrigin).href;
  const author = seoText(article.author);

  const jsonLdNodes: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      headline: title,
      description,
      image: [image],
      inLanguage: article.vi ? 'vi-VN' : 'en-US',
      ...(date ? { datePublished: date, dateModified: date } : {}),
      ...(article.cat ? { articleSection: article.cat } : {}),
      ...(cleanTags.length > 0 ? { keywords: cleanTags.join(', ') } : {}),
      ...(wordCount ? { wordCount } : {}),
      author: !author || /xuân hi[ếể]n/i.test(author) ? { '@id': personId } : { '@type': 'Person', name: author },
      publisher: { '@id': organizationId },
    },
    breadcrumb('/blog', title, path),
  ];

  if (faqs.length > 0) {
    jsonLdNodes.push(faqSchema(faqs, url));
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <JsonLd nodes={jsonLdNodes} />
      <ArticlePageClient
        article={article}
        canonicalSlug={canonicalSlug}
        readingList={relatedArticles(articleEntries, article, canonicalSlug)}
      />
    </div>
  );
}
