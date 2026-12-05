import { SubPageHeader } from '../../components/SubPageHeader';
import { ProductsSection } from '../../components/ProductsSection';
import { SubPageBottomCta } from '../../components/SubPageBottomCta';
import { getSiteContent } from '../../lib/siteContent';

export default async function ProjectsPage() {
  const { projects } = await getSiteContent();

  return (
    <>
      <SubPageHeader
        title="Dự Án & Showcase Thực Tế"
        lang="vi"
      />
      <ProductsSection
        lang="vi"
        initialProjects={projects}
        isSubpage={true}
      />
      <SubPageBottomCta lang="vi" />
    </>
  );
}
