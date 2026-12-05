import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findArticle, siteOrigin } from '../../../lib/siteContent';
import ArticlePageClient from './ArticlePageClient';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await findArticle(slug);
  
  if (!article) return { title: 'Không tìm thấy bài viết' };

  const translation = article.vi ?? article.en!;
  return {
    title: `${translation.title} | Blog Xuân Hiến`,
    description: translation.dek || article.excerpt || translation.title,
    alternates: { canonical: `/article/${encodeURIComponent(article.slug || slug)}` },
    openGraph: {
      url: `/article/${encodeURIComponent(article.slug || slug)}`,
      images: [translation.coverImage || article.coverImage || '/og-image.jpg'],
    }
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) notFound();
  const translation = article.vi ?? article.en!;
  
  return (
    <div className="min-h-screen bg-slate-50 pt-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              "headline": translation.title,
              "image": new URL(translation.coverImage || article.coverImage || '/og-image.jpg', siteOrigin).href,
              "description": translation.dek || article.excerpt || translation.title,
              "author": {
                "@type": "Person",
                "name": "MC Xuân Hiến",
                "url": siteOrigin
              },
              "publisher": {
                "@type": "Organization",
                "name": "MC Nguyễn Hồng Xuân Hiến — Media & Training Studio",
                "logo": {
                  "@type": "ImageObject",
                  "url": `${siteOrigin}/og-image.jpg`
                }
              },
              "datePublished": article.date?.replace(/\./g, '-'),
            }).replace(/</g, '\\u003c')
          }}
        />
      <ArticlePageClient article={article} />
    </div>
  );
}
