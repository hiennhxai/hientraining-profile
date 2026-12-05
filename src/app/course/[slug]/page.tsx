import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd } from '../../../components/JsonLd';
import { breadcrumb, organizationId, pageMetadata, seoImage, seoText } from '../../../lib/seo';
import { findCourse, siteOrigin } from '../../../lib/siteContent';
import CoursePageClient from './CoursePageClient';

type CoursePageProps = { params: Promise<{ slug: string }> };

async function getCoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const item = await findCourse(slug);
  if (!item) notFound();
  const path = `/course/${encodeURIComponent(item.id)}`;
  const title = seoText(item.title);
  const description = seoText(item.subtitle) || title;
  const image = seoImage(item.bannerImage || item.thumbnailUrl);
  return { item, slug, path, title, description, image };
}

export async function generateMetadata(props: CoursePageProps) {
  const { path, title, description, image } = await getCoursePage(props);
  return pageMetadata({ path, title, description, image });
}

export default async function CoursePage(props: CoursePageProps) {
  const { item, slug, path, title, description, image } = await getCoursePage(props);
  if (item.id !== slug) permanentRedirect(path);
  const url = new URL(path, siteOrigin).href;

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <JsonLd nodes={[
        {
          '@type': 'Course',
          '@id': `${url}#course`,
          url,
          name: title,
          description,
          image,
          provider: { '@id': organizationId },
          ...(typeof item.price === 'number' && item.price > 0 && {
            offers: { '@type': 'Offer', url, priceCurrency: 'VND', price: item.price },
          }),
        },
        breadcrumb('/courses', title, path),
      ]} />
      <CoursePageClient course={item} />
    </div>
  );
}
