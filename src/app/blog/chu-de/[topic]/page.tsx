import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '../../../../components/JsonLd';
import { blogTopics } from '../../../../data/blogTopics';
import { breadcrumb, pageMetadata, seoText } from '../../../../lib/seo';
import { getSiteContent } from '../../../../lib/siteContent';

type Props = { params: Promise<{ topic: string }> };

async function getTopic(params: Props['params']) {
  const { topic: slug } = await params;
  const topic = blogTopics.find(item => item.slug === slug);
  if (!topic) notFound();
  return topic;
}

export async function generateMetadata({ params }: Props) {
  const topic = await getTopic(params);
  return pageMetadata({ path: `/blog/chu-de/${topic.slug}`, title: topic.title, description: topic.description });
}

export default async function BlogTopicPage({ params }: Props) {
  const topic = await getTopic(params);
  const { articleEntries } = await getSiteContent();
  const articles = articleEntries.filter(([, article]) => topic.categories.includes(article.cat));
  const availableSlugs = new Set(articles.map(([key, article]) => article.slug || key));

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pb-12 pt-24 sm:px-6">
      <JsonLd nodes={[breadcrumb('/blog', topic.title, `/blog/chu-de/${topic.slug}`)]} />
      <nav aria-label="Đường dẫn chuyên mục">
        <Link href="/blog" className="text-sm font-bold text-orange-800 underline underline-offset-4">Góc kiến thức</Link>
      </nav>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{topic.title}</h1>
        <p className="mt-3 leading-relaxed text-slate-600">{topic.description}</p>
      </header>
      <section>
        <h2 className="mb-3 text-xl font-extrabold text-slate-900">Bắt đầu từ đâu?</h2>
        <ol className="list-decimal space-y-4 rounded-xl border border-slate-200 bg-white py-4 pl-9 pr-4">
          {topic.steps.map(step => (
            <li key={step.slug} className="pl-1">
              {availableSlugs.has(step.slug)
                ? <Link href={`/article/${step.slug}`} prefetch={false} className="font-bold text-orange-800 underline underline-offset-4">{step.label}</Link>
                : <span className="font-bold text-slate-900">{step.label}</span>}
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>
      {articles.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-extrabold text-slate-900">Bài viết trong chủ đề</h2>
          <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white p-4">
            {articles.map(([key, article]) => {
              const translation = article.vi ?? article.en!;
              return (
                <li key={key} className="py-3 first:pt-0 last:pb-0">
                  <Link href={`/article/${encodeURIComponent(article.slug || key)}`} prefetch={false} className="font-bold text-orange-800 underline underline-offset-4">{translation.title}</Link>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{seoText(translation.dek || article.excerpt)}</p>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
