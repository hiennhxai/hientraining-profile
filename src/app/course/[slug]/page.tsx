import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd } from '../../../components/JsonLd';
import { getCourseImageAlt } from '../../../data/courses';
import { breadcrumb, organizationId, pageMetadata, personId, seoImage, seoText } from '../../../lib/seo';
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
  const syllabusTopics = (item.lessons || []).map(l => seoText(l.lessonTitle)).filter(Boolean);
  return { item, slug, path, title, description, image, syllabusTopics };
}

export async function generateMetadata(props: CoursePageProps) {
  const { path, title, description, image, item } = await getCoursePage(props);
  const metadataTitle = `${title} (Học 1 Kèm 1)`;
  return pageMetadata({
    path,
    title: metadataTitle,
    description: `${description}. Thời lượng: ${seoText(item.duration)}. Đào tạo 1 kèm 1 tại TP.HCM & Online cùng MC Xuân Hiến.`,
    image,
    imageAlt: getCourseImageAlt(item.bannerImage || item.thumbnailUrl, metadataTitle),
    keywords: [title, seoText(item.badge), 'học 1 kèm 1', 'MC Xuân Hiến', 'Hiến Training'],
  });
}

export default async function CoursePage(props: CoursePageProps) {
  const { item, slug, path, title, description, image, syllabusTopics } = await getCoursePage(props);
  if (item.id !== slug) permanentRedirect(path);
  const url = new URL(path, siteOrigin).href;

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <JsonLd nodes={[
        {
          '@type': 'Course',
          '@id': `${url}#course`,
          url,
          courseCode: seoText(item.code),
          name: title,
          description,
          image: [image],
          inLanguage: 'vi-VN',
          provider: { '@id': organizationId },
          instructor: { '@id': personId },
          ...(syllabusTopics.length > 0 ? { teaches: syllabusTopics } : {}),
          hasCourseInstance: [
            {
              '@type': 'CourseInstance',
              courseMode: 'onsite',
              location: {
                '@type': 'Place',
                name: 'Studio Hiến Training — TP. Hồ Chí Minh',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Thành phố Hồ Chí Minh',
                  addressCountry: 'VN',
                },
              },
              instructor: { '@id': personId },
            },
            {
              '@type': 'CourseInstance',
              courseMode: 'online',
              instructor: { '@id': personId },
            },
          ],
          ...(typeof item.price === 'number' && item.price > 0 && {
            offers: {
              '@type': 'Offer',
              url,
              priceCurrency: 'VND',
              price: item.price,
              availability: 'https://schema.org/InStock',
            },
          }),
        },
        breadcrumb('/courses', title, path),
      ]} />
      <CoursePageClient course={item} />
    </div>
  );
}
