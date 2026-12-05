import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd } from '../../../components/JsonLd';
import { articleDate, relatedArticles } from '../../../data/blogTopics';
import { breadcrumb, organizationId, pageMetadata, personId, seoImage, seoText } from '../../../lib/seo';
import { findArticle, getSiteContent, siteOrigin } from '../../../lib/siteContent';
import ArticlePageClient from './ArticlePageClient';

type ArticlePageProps = { params: Promise<{ slug: string }> };

async function getArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) notFound();
  const translation = article.vi ?? article.en!;
  const path = `/article/${encodeURIComponent(article.slug || slug)}`;
  const title = seoText(translation.title);
  const description = seoText(translation.dek || article.excerpt) || title;
  const image = seoImage(translation.coverImage || article.coverImage);
  const date = articleDate(article.date);

  return { article, slug, path, title, description, image, date };
}

export async function generateMetadata(props: ArticlePageProps) {
  const { path, title, description, image, date } = await getArticlePage(props);
  return pageMetadata({ path, title, description, image, article: { publishedTime: date } });
}

export default async function ArticlePage(props: ArticlePageProps) {
  const { article, slug, path, title, description, image, date } = await getArticlePage(props);
  if (article.slug && article.slug !== slug) permanentRedirect(path);
  const { articleEntries } = await getSiteContent();
  const url = new URL(path, siteOrigin).href;
  const author = seoText(article.author);

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <JsonLd nodes={[
        {
          '@type': 'BlogPosting',
          '@id': `${url}#article`,
          url,
          mainEntityOfPage: url,
          headline: title,
          description,
          image,
          inLanguage: article.vi ? 'vi' : 'en',
          datePublished: date,
          author: !author || /xuân hiến/i.test(author) ? { '@id': personId } : { '@type': 'Person', name: author },
          publisher: { '@id': organizationId },
        },
        breadcrumb('/blog', title, path),
      ]} />
      <ArticlePageClient article={article} canonicalSlug={article.slug || slug} readingList={relatedArticles(articleEntries, article, article.slug || slug)} />
    </div>
  );
}
