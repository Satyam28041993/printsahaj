import { about } from "@content/about";
import { printSahajSite } from "@content/site";
import { EMAIL } from "@/data/contact";
import { SITE_URL } from "@content/seo";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SERVICE_ID = `${SITE_URL}/#localbusiness`;

/** Digits already published on the site, in schema.org telephone form. */
const TELEPHONE = "+91-96507-44197";

/**
 * Verified public details only: name, URL, email, phone, founder, LinkedIn,
 * and the Vasai East address shown on /about. No ratings, hours, or PIN.
 */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "PrintSahaj",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-512.png`, width: 512, height: 512 },
      email: EMAIL,
      telephone: TELEPHONE,
      founder: {
        "@type": "Person",
        name: about.founder.name,
        jobTitle: "Founder",
        url: `${SITE_URL}/about/`,
        sameAs: [about.founder.linkedin],
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: EMAIL,
        telephone: TELEPHONE,
        areaServed: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "PrintSahaj",
      description: printSahajSite.meta.description,
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-IN",
    },
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": SERVICE_ID,
      name: "PrintSahaj",
      url: SITE_URL,
      image: `${SITE_URL}/logo-512.png`,
      email: EMAIL,
      telephone: TELEPHONE,
      description: printSahajSite.meta.description,
      parentOrganization: { "@id": ORGANIZATION_ID },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sativali",
        addressLocality: "Vasai East",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Vasai-Virar" },
        { "@type": "City", name: "Mumbai" },
        { "@type": "AdministrativeArea", name: "Palghar" },
        { "@type": "Country", name: "India" },
      ],
    },
  ],
};

/** Who offers a service and where. Points at the business entity above. */
export const SERVICE_AREA_JSON_LD = {
  provider: { "@id": SERVICE_ID },
  areaServed: { "@type": "Country", name: "India" },
};
