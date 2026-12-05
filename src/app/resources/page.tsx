import { SubPageHeader } from '../../components/SubPageHeader';
import { ResourceLibrarySection } from '../../components/ResourceLibrarySection';
import { SubPageBottomCta } from '../../components/SubPageBottomCta';
import { JsonLd } from '../../components/JsonLd';
import { seoText } from '../../lib/seo';
import { getSiteContent, siteOrigin } from '../../lib/siteContent';

export default async function ResourcesPage() {
  const { resources } = await getSiteContent();
  const pageUrl = `${siteOrigin}/resources`;

  return (
    <>
      <JsonLd nodes={[
        {
          '@type': 'CollectionPage',
          '@id': `${pageUrl}#collection`,
          url: pageUrl,
          name: 'Kho Tài Liệu & Biểu Mẫu Thực Hành Miễn Phí — Hiến Training',
          description: 'Tổng hợp Ebook hướng dẫn, mẫu kịch bản livestream bán hàng, bài tập luyện giọng và checklist thiết bị phòng studio miễn phí.',
          inLanguage: 'vi-VN',
          isPartOf: { '@id': `${siteOrigin}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: resources.map((res, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: seoText(res.title),
              description: seoText(res.description),
              url: pageUrl,
            })),
          },
        },
      ]} />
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
