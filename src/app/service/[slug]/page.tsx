import { Metadata } from 'next';
import { findService, siteOrigin } from '../../../lib/siteContent';
import { redirect } from 'next/navigation';
import ServicePageClient from './ServicePageClient';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await findService(slug);
  
  if (!service) return { title: 'Không tìm thấy dịch vụ' };

  return {
    title: `${service.title} | Dịch Vụ Xuân Hiến`,
    description: service.description || service.title,
    openGraph: {
      images: [service.thumbnailUrl || service.galleryPhotos?.[0] || '/og-image.jpg'],
    }
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await findService(slug);

  if (!service) {
    redirect('/services');
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": service.title,
            "description": service.description || service.title,
            "provider": {
              "@type": "Organization",
              "name": "MC Nguyễn Hồng Xuân Hiến — Media & Training Studio",
              "sameAs": siteOrigin
            },
            "image": service.thumbnailUrl || service.galleryPhotos?.[0] || '/og-image.jpg'
          }).replace(/</g, '\\u003c')
        }}
      />
      <ServicePageClient service={service} />
    </div>
  );
}