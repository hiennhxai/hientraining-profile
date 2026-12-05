'use client';

import Script from 'next/script';
import { useEffect, useState, useSyncExternalStore } from 'react';

const publicSite = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hientraining.com');
const gaId = (process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID ?? 'G-PWN56EC56G').trim();
const gtmId = (process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID ?? 'GTM-NFLM4L48').trim();
const metaId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || '';
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || '';

const subscribe = () => () => {};
const serverSnapshot = () => false;
const isPublicSite = () => window.location.origin === publicSite.origin;

export function MarketingTags() {
  const enabled = useSyncExternalStore(subscribe, isPublicSite, serverSnapshot);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      setReady(true);
    };
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(evt => window.addEventListener(evt, activate, { once: true, passive: true }));
    const timer = window.setTimeout(activate, 9000);
    return () => {
      events.forEach(evt => window.removeEventListener(evt, activate));
      window.clearTimeout(timer);
    };
  }, [enabled]);

  if (!enabled || !ready) return null;

  return (
    <>
      {/^G-[A-Z0-9]+$/.test(gaId) && (
        <Script id="google-analytics-config" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', ${JSON.stringify(gaId)});
          `}
        </Script>
      )}
      {/^GTM-[A-Z0-9]+$/.test(gtmId) && (
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
            var tag = document.createElement('script');
            tag.async = true;
            tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + ${JSON.stringify(gtmId)};
            document.head.appendChild(tag);
          `}
        </Script>
      )}
      {/^\d{5,20}$/.test(metaId) && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            window.fbq('init', ${JSON.stringify(metaId)});
            window.fbq('trackSingle', ${JSON.stringify(metaId)}, 'PageView');
          `}
        </Script>
      )}
      {/^[a-z0-9]{6,20}$/i.test(clarityId) && (
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", ${JSON.stringify(clarityId)});
          `}
        </Script>
      )}
    </>
  );
}

export function trackConsultationLead() {
  if (!isPublicSite()) return;
  const analytics = window as Window & {
    gtag?: (command: 'event', event: string, parameters: { send_to: string }) => void;
    fbq?: (command: 'trackSingle', pixelId: string, event: string) => void;
  };
  if (/^G-[A-Z0-9]+$/.test(gaId) && typeof analytics.gtag === 'function') {
    analytics.gtag('event', 'generate_lead', { send_to: gaId });
  }
  if (/^\d{5,20}$/.test(metaId) && typeof analytics.fbq === 'function') {
    analytics.fbq('trackSingle', metaId, 'Lead');
  }
}
