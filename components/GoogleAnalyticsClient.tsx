"use client";

import Script from "next/script";

const GA_MEASUREMENT_ID = "G-NR8TCEN961";

export default function GoogleAnalyticsClient() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
          if (location.pathname === '/case-studies') gtag('event', 'case_study_view');
          document.addEventListener('click', function(event) {
            const anchor = event.target instanceof Element ? event.target.closest('a') : null;
            if (!anchor) return;
            if (anchor.protocol === 'mailto:') {
              gtag('event', 'email_click', { source_page: location.pathname });
            } else if (anchor.origin === location.origin && ['/case-studies', '/b2b-seo-consultant', '/seo-for-manufacturers', '/contact', '/b2b-seo-services', '/b2b-seo-audit-services'].includes(anchor.pathname)) {
              gtag('event', 'service_cta_click', { source_page: location.pathname, destination: anchor.pathname });
            }
          });
        `}
      </Script>
    </>
  );
}
