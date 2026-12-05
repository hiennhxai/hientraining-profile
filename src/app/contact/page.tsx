import { ContactSection } from '../../components/ContactSection';
import { SubPageHeader } from '../../components/SubPageHeader';
import { SubPageBottomCta } from '../../components/SubPageBottomCta';
import { findCourse, findService } from '../../lib/siteContent';

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ course?: string | string[]; service?: string | string[] }>;
}) {
  const { course, service } = await searchParams;
  const item = typeof course === 'string' && course.length <= 160
    ? await findCourse(course)
    : typeof service === 'string' && service.length <= 160 ? await findService(service) : undefined;
  const initialService = item?.title || '';

  return (
    <>
      <SubPageHeader title="Đăng Ký Tư Vấn" lang="vi" />
      <ContactSection key={initialService} lang="vi" initialService={initialService} />
      <SubPageBottomCta lang="vi" />
    </>
  );
}
