import { SubPageHeader } from '../../components/SubPageHeader';
import { ServicesSection } from '../../components/ServicesSection';
import { SubPageBottomCta } from '../../components/SubPageBottomCta';
import { JsonLd } from '../../components/JsonLd';
import { seoText } from '../../lib/seo';
import { getSiteContent, siteOrigin } from '../../lib/siteContent';

export default async function ServicesPage() {
  const { services } = await getSiteContent();

  return (
    <>
      <JsonLd nodes={[
        {
          '@type': 'ItemList',
          '@id': `${siteOrigin}/services#list`,
          name: 'Dịch Vụ Tư Vấn Setup Studio & Sản Xuất Livestream',
          itemListElement: services.map((service, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: seoText(service.title),
            url: `${siteOrigin}/service/${encodeURIComponent(service.id)}`,
          })),
        },
      ]} />
      <SubPageHeader
        title="Dịch Vụ Studio & Truyền Thông"
        lang="vi"
      />
      <ServicesSection
        lang="vi"
        initialServices={services}
        isSubpage={true}
      />
      <SubPageBottomCta lang="vi" />
    </>
  );
}
