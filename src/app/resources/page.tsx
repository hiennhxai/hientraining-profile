import { SubPageHeader } from '../../components/SubPageHeader';
import { ResourceLibrarySection } from '../../components/ResourceLibrarySection';
import { SubPageBottomCta } from '../../components/SubPageBottomCta';
import { getSiteContent } from '../../lib/siteContent';

export default async function ResourcesPage() {
  const { resources } = await getSiteContent();

  return (
    <>
      <SubPageHeader
        title="Kho Tài Liệu & Biểu Mẫu Thực Chiến"
        lang="vi"
      />
      <ResourceLibrarySection
        lang="vi"
        initialResources={resources}
        isSubpage={true}
      />
      <SubPageBottomCta lang="vi" />
    </>
  );
}
