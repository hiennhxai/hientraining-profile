import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '../../../../components/JsonLd';
import { blogTopics } from '../../../../data/blogTopics';
import { breadcrumb, organizationId, pageMetadata, seoText } from '../../../../lib/seo';
import { getSiteContent, siteOrigin } from '../../../../lib/siteContent';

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
  const { articleEntries, courses, services } = await getSiteContent();
  const articles = articleEntries.filter(([, article]) => topic.categories.includes(article.cat));
  const availableSlugs = new Set(articles.map(([key, article]) => article.slug || key));
  const matchedCourses = courses.filter(c => topic.relatedCourseIds.includes(c.id));
  const matchedServices = services.filter(s => topic.relatedServiceIds.includes(s.id));
  const topicPath = `/blog/chu-de/${topic.slug}`;
  const topicUrl = new URL(topicPath, siteOrigin).href;

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pb-12 pt-24 sm:px-6">
      <JsonLd nodes={[
        {
          '@type': 'CollectionPage',
          '@id': `${topicUrl}#collection`,
          url: topicUrl,
          name: topic.title,
          description: topic.description,
          inLanguage: 'vi-VN',
          isPartOf: { '@id': `${siteOrigin}/#website` },
          publisher: { '@id': organizationId },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: articles.map(([key, article], idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: seoText((article.vi ?? article.en)?.title),
              url: `${siteOrigin}/article/${encodeURIComponent(article.slug || key)}`,
            })),
          },
        },
        breadcrumb('/blog', topic.title, topicPath),
      ]} />
      <nav aria-label="Đường dẫn chuyên mục">
        <Link href="/blog" className="text-sm font-bold text-orange-800 underline underline-offset-4">← Góc kiến thức</Link>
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
          <h2 className="mb-3 text-xl font-extrabold text-slate-900">Bài viết trong chủ đề ({articles.length})</h2>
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
      {(matchedCourses.length > 0 || matchedServices.length > 0) && (
        <section className="rounded-2xl border border-orange-200 bg-orange-50/60 p-6 space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900">Lộ trình thực hành 1 kèm 1 & Dịch vụ liên quan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchedCourses.map(course => (
              <Link
                key={course.id}
                href={`/course/${encodeURIComponent(course.id)}`}
                prefetch={false}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-orange-400 transition-colors"
              >
                <span className="text-[10px] font-mono font-bold uppercase text-orange-700">Khóa học 1-1 · {course.code}</span>
                <h3 className="mt-1 text-base font-extrabold text-slate-900">{course.title}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{seoText(course.subtitle)}</p>
              </Link>
            ))}
            {matchedServices.map(service => (
              <Link
                key={service.id}
                href={`/service/${encodeURIComponent(service.id)}`}
                prefetch={false}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-orange-400 transition-colors"
              >
                <span className="text-[10px] font-mono font-bold uppercase text-amber-700">Dịch vụ thực hiện</span>
                <h3 className="mt-1 text-base font-extrabold text-slate-900">{service.title}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{seoText(service.description)}</p>
              </Link>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-bold">
            <Link href="/resources" className="text-orange-800 underline underline-offset-4">Tải biểu mẫu & tài liệu miễn phí</Link>
            <Link href="/contact" className="text-slate-700 underline underline-offset-4 hover:text-orange-700">Đặt lịch tư vấn 1-1 với MC Xuân Hiến</Link>
          </div>
        </section>
      )}
    </div>
  );
}
