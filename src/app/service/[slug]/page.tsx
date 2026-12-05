import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd } from '../../../components/JsonLd';
import { breadcrumb, organizationId, pageMetadata, seoImage, seoText } from '../../../lib/seo';
import { findService, siteOrigin } from '../../../lib/siteContent';
import ServicePageClient from './ServicePageClient';

type ServicePageProps = { params: Promise<{ slug: string }> };

async function getServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const item = await findService(slug);
  if (!item) notFound();
  const path = `/service/${encodeURIComponent(item.id)}`;
  const title = seoText(item.title);
  const description = seoText(item.description) || title;
  const image = seoImage(item.thumbnailUrl || item.galleryPhotos?.[0]);
  return { item, slug, path, title, description, image };
}

export async function generateMetadata(props: ServicePageProps) {
  const { path, title, description, image } = await getServicePage(props);
  return pageMetadata({ path, title, description, image });
}

export default async function ServicePage(props: ServicePageProps) {
  const { item, slug, path, title, description, image } = await getServicePage(props);
  if (item.id !== slug) permanentRedirect(path);
  const url = new URL(path, siteOrigin).href;

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <JsonLd nodes={[
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          url,
          name: title,
          description,
          image,
          provider: { '@id': organizationId },
          areaServed: { '@type': 'City', name: 'Thành phố Hồ Chí Minh' },
        },
        breadcrumb('/services', title, path),
      ]} />
      <ServicePageClient service={item} />
    </div>
  );
}
