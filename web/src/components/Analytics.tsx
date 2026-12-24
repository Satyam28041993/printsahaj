import Script from "next/script";

/** Google Analytics 4 web stream "Printsahaj" (https://printsahaj.com/). */
export const GA_MEASUREMENT_ID = "G-PYYWTW1RKN";

/**
 * Loads only on the live domain, so local and preview visits are not counted.
 * Page changes inside the site are picked up by GA4 enhanced measurement.
 * Mounted on the home page and the (pages) layout, never on /prisha.
 */
const script = `(function(){if(!/^(www\\.)?printsahaj\\.com$/.test(location.hostname))return;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${GA_MEASUREMENT_ID}");var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}";document.head.appendChild(s)})();`;

export default function Analytics() {
  return (
    <Script id="ga4" strategy="afterInteractive">
      {script}
    </Script>
  );
}
