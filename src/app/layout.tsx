import type { Metadata } from 'next';
import { Montserrat, Lora, JetBrains_Mono } from 'next/font/google';
import '../index.css';
import { ClientLayout } from './ClientLayout';
import { JsonLd } from '../components/JsonLd';
import { MarketingTags } from '../components/MarketingTags';
import { getSiteContent, siteOrigin } from '../lib/siteContent';
import { extractSameAsUrls, organizationId, pageMetadata, personId, publicPages, seoImage, seoText, siteName } from '../lib/seo';
import { normalizeVietnameseFont } from '../utils/typographyEngine';

export const revalidate = 3600;

const montserrat = Montserrat({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-next-heading',
});

const lora = Lora({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-next-body',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-next-mono',
});

export async function generateMetadata(): Promise<Metadata> {
  const { general } = await getSiteContent();
  return {
    ...pageMetadata({
      path: '/',
      ...publicPages['/'],
      image: general.ogImage,
      keywords: [
        'MC Xuân Hiến',
        'Nguyễn Hồng Xuân Hiến',
        'Hiến Training',
        'đào tạo MC 1 kèm 1',
        'học luyện giọng nói tphcm',
        'học livestream bán hàng 1 kèm 1',
        'setup studio livestream tphcm',
        'quản trị sự tự tin trước ống kính',
      ],
    }),
    metadataBase: new URL(siteOrigin),
    icons: {
      icon: [
        { url: '/favicon-96.png', type: 'image/png', sizes: '96x96' },
        { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
    },
    ...(process.env.GOOGLE_SITE_VERIFICATION && {
      verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    }),
  };
}

export default async function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  const { general, socialLinks } = await getSiteContent();
  const fontHeading = normalizeVietnameseFont(general.fontHeading, 'Montserrat');
  const fontBody = normalizeVietnameseFont(general.fontBody, 'Lora');
  const fontMono = normalizeVietnameseFont(general.fontMono, 'JetBrains Mono');
  const fontSizeScale = general.fontSizeScale || 100;

  const isBuiltinHeading = fontHeading.toLowerCase() === 'montserrat';
  const isBuiltinBody = fontBody.toLowerCase() === 'lora';
  const isBuiltinMono = fontMono.toLowerCase() === 'jetbrains mono';

  const headingStack = isBuiltinHeading ? `var(--font-next-heading), 'Montserrat', sans-serif` : `'${fontHeading}', var(--font-next-heading), sans-serif`;
  const bodyStack = isBuiltinBody ? `var(--font-next-body), 'Lora', Georgia, serif` : `'${fontBody}', var(--font-next-body), sans-serif`;
  const monoStack = isBuiltinMono ? `var(--font-next-mono), 'JetBrains Mono', monospace` : `'${fontMono}', var(--font-next-mono), monospace`;

  const customFamilies: string[] = [];
  if (!isBuiltinHeading) customFamilies.push(`family=${encodeURIComponent(fontHeading)}:wght@400;500;600;700;800`);
  if (!isBuiltinBody) customFamilies.push(`family=${encodeURIComponent(fontBody)}:wght@400;500;600;700`);
  if (!isBuiltinMono) customFamilies.push(`family=${encodeURIComponent(fontMono)}:wght@400;500;600;700`);
  const customFontUrl = customFamilies.length > 0
    ? `https://fonts.googleapis.com/css2?${customFamilies.join('&')}&display=swap&subset=vietnamese`
    : null;

  const sameAs = extractSameAsUrls(socialLinks);
  const hotline = (general.phoneHotline || '0813 13 13 85').trim();
  const email = (general.emailContact || 'admin@xuanhien.info').trim();

  return (
    <html
      lang="vi"
      id="html-root"
      className={`${montserrat.variable} ${lora.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="application/rss+xml" title={`${siteName} RSS Feed`} href={`${siteOrigin}/rss.xml`} />
        <link rel="ard" href="/.well-known/ard.json" />
        {customFontUrl && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link href={customFontUrl} rel="stylesheet" />
          </>
        )}
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --font-heading: ${headingStack};
              --font-body: ${bodyStack};
              --font-mono: ${monoStack};
              --font-size-scale: ${fontSizeScale}%;
              --disp: ${headingStack};
              --body: ${bodyStack};
              --mono: ${monoStack};
            }
            body, button, input, textarea, select {
              font-family: ${bodyStack} !important;
            }
            h1, h2, h3, h4, h5, h6, .font-extrabold, .font-black, .font-bold, .font-display, [class*="font-extrabold"], [class*="font-bold"] {
              font-family: ${headingStack} !important;
            }
            .font-mono, [class*="font-mono"] {
              font-family: ${monoStack} !important;
            }
          `
        }} />
      </head>
      <body suppressHydrationWarning>
        <JsonLd nodes={[
          {
            '@type': 'WebSite',
            '@id': siteOrigin + '/#website',
            name: siteName,
            alternateName: ['MC Xuân Hiến', 'Xuân Hiến Training'],
            url: siteOrigin + '/',
            inLanguage: 'vi-VN',
            publisher: { '@id': organizationId },
          },
          {
            '@type': ['EducationalOrganization', 'ProfessionalService'],
            '@id': organizationId,
            name: siteName,
            alternateName: ['BILY STUDIO', 'Đào Tạo Kỹ Năng 1 Kèm 1 & Studio Livestream — MC Xuân Hiến'],
            description: publicPages['/'].description,
            url: siteOrigin + '/',
            logo: seoImage(general.logoImageUrl || '/icon-512.png'),
            image: seoImage(general.ogImage),
            telephone: hotline,
            email,
            priceRange: '$$',
            founder: { '@id': personId },
            address: {
              '@type': 'PostalAddress',
              streetAddress: '1886/91/25 Huỳnh Tấn Phát, Nhà Bè',
              addressLocality: 'Thành phố Hồ Chí Minh',
              addressRegion: 'TP.HCM',
              postalCode: '700000',
              addressCountry: 'VN',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 10.678356,
              longitude: 106.749494,
            },
            hasMap: 'https://www.google.com/maps/place/BILY+STUDIO/@10.678356,106.749494,17z',
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                opens: '08:30',
                closes: '23:30',
              },
            ],
            areaServed: [
              { '@type': 'City', name: 'Thành phố Hồ Chí Minh' },
              { '@type': 'Country', name: 'Việt Nam' },
            ],
            contactPoint: [
              {
                '@type': 'ContactPoint',
                telephone: hotline,
                email,
                contactType: 'customer support',
                areaServed: 'VN',
                availableLanguage: ['Vietnamese', 'English'],
              },
            ],
            ...(sameAs.length > 0 ? { sameAs } : {}),
          },
          {
            '@type': 'Person',
            '@id': personId,
            name: 'Nguyễn Hồng Xuân Hiến',
            alternateName: ['MC Xuân Hiến', 'Xuân Hiến'],
            jobTitle: 'MC Truyền hình, Giảng viên Đào tạo Kỹ năng 1 kèm 1 & Chuyên gia Setup Studio Livestream',
            description: seoText(general.heroSub) || 'MC truyền hình với hơn 10 năm kinh nghiệm, Á quân Gương Mặt Truyền Hình TV Face 2017 và hơn 8 năm tư vấn lắp đặt phòng Studio Livestream.',
            url: siteOrigin + '/about',
            image: seoImage(general.heroPortraitUrl || general.ogImage),
            worksFor: { '@id': organizationId },
            award: [
              'Á quân Gương Mặt Truyền Hình — The TV Face 2017',
              'Top 12 Người dẫn chương trình Truyền hình toàn quốc',
            ],
            knowsAbout: [
              'Đào tạo MC dẫn chương trình',
              'Luyện giọng nói và hơi thở',
              'Quản trị sự tự tin trước ống kính và đám đông',
              'Kỹ năng bán hàng Livestream và xây dựng kịch bản TikTok Shop',
              'Tư vấn thiết kế và lắp đặt phòng Studio Livestream',
              'Kỹ thuật ánh sáng studio, âm thanh micro/soundcard và OBS Multi-cam',
            ],
            ...(sameAs.length > 0 ? { sameAs } : {}),
          },
        ]} />
        <MarketingTags />
        <div id="google_translate_element" style={{ position: 'fixed', bottom: 0, left: 0, width: '1px', height: '1px', opacity: 0.0001, pointerEvents: 'none', zIndex: -1 }}></div>
        <script dangerouslySetInnerHTML={{
          __html: `
          (function() {
            if (!sessionStorage.getItem('xuanhien_keep_lang')) {
              var hostname = window.location.hostname;
              var domains = ['', '.' + hostname, hostname];
              var parts = hostname.split('.');
              if (parts.length > 1) {
                domains.push('.' + parts[parts.length - 2] + '.' + parts[parts.length - 1]);
              }
              domains.forEach(function(d) {
                var domainStr = d ? '; domain=' + d : '';
                document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/' + domainStr;
              });
            }
            sessionStorage.removeItem('xuanhien_keep_lang');

            window.googleTranslateElementInit = function() {
              if (window.google && window.google.translate) {
                new window.google.translate.TranslateElement({
                  pageLanguage: 'vi',
                  includedLanguages: 'en,vi',
                  layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
                }, 'google_translate_element');
              }
            };

            window.__loadGoogleTranslate = function() {
              if (document.getElementById('gt-translate-script')) return;
              var s = document.createElement('script');
              s.id = 'gt-translate-script';
              s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
              s.async = true;
              document.body.appendChild(s);
            };

            if (document.cookie.indexOf('googtrans=/vi/en') !== -1 || document.cookie.indexOf('googtrans=/auto/en') !== -1) {
              window.__loadGoogleTranslate();
            }
          })();
          `
        }} />

        <ClientLayout>
          {children}
          {modal}
        </ClientLayout>
      </body>
    </html>
  );
}
