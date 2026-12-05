import { Metadata } from 'next';
import { findCourse, siteOrigin } from '../../../lib/siteContent';
import { redirect } from 'next/navigation';
import CoursePageClient from './CoursePageClient';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = await findCourse(slug);
  
  if (!course) return { title: 'Không tìm thấy khóa học' };

  return {
    title: `${course.title} | Khóa Học Xuân Hiến`,
    description: course.subtitle || course.title,
    openGraph: {
      images: [course.bannerImage || course.thumbnailUrl || '/og-image.jpg'],
    }
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await findCourse(slug);

  if (!course) {
    redirect('/courses');
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            "name": course.title,
            "description": course.subtitle || course.title,
            "provider": {
              "@type": "Organization",
              "name": "MC Nguyễn Hồng Xuân Hiến — Media & Training Studio",
              "sameAs": siteOrigin
            },
            "image": course.bannerImage || course.thumbnailUrl || '/og-image.jpg',
            "offers": {
              "@type": "Offer",
              "category": course.price > 0 ? "Paid" : "Free",
              "priceCurrency": "VND",
              "price": course.price || 0
            }
          }).replace(/</g, '\\u003c')
        }}
      />
      <CoursePageClient course={course} />
    </div>
  );
}