import { SubPageHeader } from '../../components/SubPageHeader';
import { CoursesSection } from '../../components/CoursesSection';
import { FaqSection } from '../../components/FaqSection';
import { SubPageBottomCta } from '../../components/SubPageBottomCta';
import { JsonLd } from '../../components/JsonLd';
import { seoText } from '../../lib/seo';
import { getSiteContent, siteOrigin } from '../../lib/siteContent';

export default async function CoursesPage() {
  const { courses } = await getSiteContent();

  return (
    <>
      <JsonLd nodes={[
        {
          '@type': 'ItemList',
          '@id': `${siteOrigin}/courses#list`,
          name: 'Các Khóa Học Đào Tạo 1 Kèm 1 Cùng MC Xuân Hiến',
          itemListElement: courses.map((course, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: seoText(course.title),
            url: `${siteOrigin}/course/${encodeURIComponent(course.id)}`,
          })),
        },
      ]} />
      <SubPageHeader
        title="Các Khóa Học Đào Tạo 1 Kèm 1"
        lang="vi"
      />
      <CoursesSection
        lang="vi"
        initialCourses={courses}
        layout="grid"
        isSubpage={true}
      />
      <FaqSection
        pagePath="/courses"
        title="Câu Hỏi Thường Gặp Về Lộ Trình Học 1 Kèm 1"
      />
      <SubPageBottomCta lang="vi" />
    </>
  );
}
