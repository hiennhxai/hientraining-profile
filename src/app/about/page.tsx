import { SubPageHeader } from '../../components/SubPageHeader';
import { AboutSection } from '../../components/AboutSection';
import { SubPageBottomCta } from '../../components/SubPageBottomCta';
import { getSiteContent } from '../../lib/siteContent';

export default async function AboutPage() {
  const { general } = await getSiteContent();

  return (
    <>
      <SubPageHeader
        title="Câu Chuyện Của Xuân Hiến"
        lang="vi"
      />
      <AboutSection
        lang="vi"
        initialGeneral={general}
        isSubpage={true}
      />
      <SubPageBottomCta lang="vi" />
    </>
  );
}
