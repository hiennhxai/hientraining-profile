import type { Metadata } from 'next';
import Script from 'next/script';
import '../index.css';
import { ClientLayout } from './ClientLayout';
import { JsonLd } from '../components/JsonLd';
import { MarketingTags } from '../components/MarketingTags';
import { getSiteContent, siteOrigin } from '../lib/siteContent';
import { organizationId, pageMetadata, personId, publicPages, seoImage, siteName } from '../lib/seo';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { general } = await getSiteContent();
  return {
    ...pageMetadata({ path: '/', ...publicPages['/'], image: general.ogImage }),
    metadataBase: new URL(siteOrigin),
    ...(process.env.GOOGLE_SITE_VERIFICATION && {
      verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    }),
  };
}

export default async function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  const { general } = await getSiteContent();
  const fontHeading = general.fontHeading || 'Montserrat';
  const fontBody = general.fontBody || 'Lora';
  const fontMono = general.fontMono || 'Fira Code';
  const fontSizeScale = general.fontSizeScale || 100;

  const fontUrl = `https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap`;

  return (
    <html lang="vi" id="html-root" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="style" href={fontUrl} />
        <link href={fontUrl} rel="stylesheet" />
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --font-heading: '${fontHeading}', sans-serif;
              --font-body: '${fontBody}', Georgia, serif;
              --font-mono: '${fontMono}', monospace;
              --font-size-scale: ${fontSizeScale}%;
              --disp: '${fontHeading}', sans-serif;
              --body: '${fontBody}', Georgia, serif;
              --mono: '${fontMono}', monospace;
            }
            body, button, input, textarea, select {
              font-family: '${fontBody}', Georgia, serif !important;
            }
            h1, h2, h3, h4, h5, h6, .font-extrabold, .font-black, .font-bold, .font-display, [class*="font-extrabold"], [class*="font-bold"] {
              font-family: '${fontHeading}', sans-serif !important;
            }
            .font-mono, [class*="font-mono"] {
              font-family: '${fontMono}', monospace !important;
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
            url: siteOrigin + '/',
            inLanguage: 'vi',
            publisher: { '@id': organizationId },
          },
          {
            '@type': 'Organization',
            '@id': organizationId,
            name: siteName,
            url: siteOrigin + '/',
            logo: seoImage(general.logoImageUrl || '/favicon.svg'),
            ...(general.phoneHotline && { telephone: general.phoneHotline }),
          },
          {
            '@type': 'Person',
            '@id': personId,
            name: 'Nguyễn Hồng Xuân Hiến',
            alternateName: 'MC Xuân Hiến',
            jobTitle: 'MC truyền hình và chuyên gia đào tạo',
            url: siteOrigin + '/about',
            worksFor: { '@id': organizationId },
          },
        ]} />
        <MarketingTags />
        <div id="google_translate_element" style={{ position: 'fixed', bottom: 0, left: 0, width: '1px', height: '1px', opacity: 0.0001, pointerEvents: 'none', zIndex: -1 }}></div>
        <script dangerouslySetInnerHTML={{
          __html: `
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
          `
        }} />
        <script dangerouslySetInnerHTML={{
          __html: `
          function googleTranslateElementInit() {
            new google.translate.TranslateElement({
              pageLanguage: 'vi',
              includedLanguages: 'en,vi',
              layout: google.translate.TranslateElement.InlineLayout.SIMPLE
            }, 'google_translate_element');
          }
          `
        }} />
        <Script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="afterInteractive" />

        <ClientLayout>
          {children}
          {modal}
        </ClientLayout>
      </body>
    </html>
  );
}
