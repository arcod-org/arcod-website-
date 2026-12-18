import { getSettings, lines, pairs } from "./site-data";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://arcod.net").replace(/\/$/, "");
export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);

/** Structured data (schema.org JSON-LD) that helps Google understand the page. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** ARCOD as an NGO — shown on every public page so Google can build a knowledge panel. */
export async function OrganizationJsonLd() {
  const s = await getSettings();
  const phones = pairs(s.phones);
  const emails = lines(s.emails);
  const sameAs = [s.facebook, s.instagram, s.youtube].filter((x) => x && /^https:\/\//.test(x));
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "NGO",
          "@id": `${SITE_URL}/#organization`,
          name: "Association for Rural Community Development",
          alternateName: "ARCOD",
          url: SITE_URL,
          logo: abs("/images/logo.jpg"),
          image: abs("/images/og-arcod.jpg"),
          description: "Non-profit working since 1988 with farmers, women, children and marginalised families in Krishnagiri and Dharmapuri districts, Tamil Nadu — in education, sustainable agriculture, health and livelihoods.",
          foundingDate: "1988",
          address: {
            "@type": "PostalAddress",
            streetAddress: "4/637, Krishnagiri Road",
            addressLocality: "Rayakottai",
            addressRegion: "Tamil Nadu",
            postalCode: "635116",
            addressCountry: "IN",
          },
          areaServed: ["Krishnagiri district", "Dharmapuri district", "Tamil Nadu"],
          ...(phones[0] ? { telephone: phones[0][0] } : {}),
          ...(emails[0] ? { email: emails[0] } : {}),
          ...(s.mapLink ? { hasMap: s.mapLink } : {}),
          ...(sameAs.length ? { sameAs } : {}),
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: "ARCOD",
          inLanguage: "en-IN",
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    }} />
  );
}
