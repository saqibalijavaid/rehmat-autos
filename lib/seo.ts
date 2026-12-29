import type { Metadata } from "next";
import { addressOneLine, primaryContact, site } from "@/data/site";

/**
 * Per-page metadata. Titles are written for the search result, not for the
 * browser tab — each one carries the city, because that is how this business
 * is found.
 */
export function pageMetadata({
  title,
  description,
  path = "/",
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url,
      locale: "en_PK",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** Keywords the client is actually trying to rank for. */
export const targetKeywords = [
  "used Japanese auto parts Lahore",
  "Bilal Ganj auto parts",
  "660cc engine Lahore",
  "Daihatsu Mira engine",
  "Honda City suspension parts",
  "engine swap Lahore",
  "Japanese used engine Lahore",
  "genuine Japanese parts Pakistan",
];

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${site.address.shop}, ${site.address.building}, ${site.address.street}`,
  addressLocality: site.address.area,
  addressRegion: site.address.city,
  addressCountry: site.address.country,
};

const geo = {
  "@type": "GeoCoordinates",
  latitude: site.geo.lat,
  longitude: site.geo.lng,
};

const sameAs = site.socials.map((s) => s.href).filter((h) => h.startsWith("http"));

/**
 * AutoPartsStore + AutoRepair, both LocalBusiness subtypes, as a @graph so the
 * parts counter and the workshop are described as what they are.
 *
 * TODO (client): openingHours below assumes 11:00–20:00 daily for calls.
 * Confirm before this goes live — wrong hours in a knowledge panel cost calls.
 */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoPartsStore",
        "@id": `${site.url}/#store`,
        name: site.name,
        alternateName: [site.secondaryName, site.googleListingName],
        description:
          "Genuine Japanese used auto parts, engines and engine assemblies, suspension, mechanical and electrical parts for Honda, Toyota, Suzuki, Daihatsu and Nissan, 660cc to 1800cc, 2005 to 2025.",
        url: site.url,
        ...(primaryContact.tel ? { telephone: primaryContact.tel } : {}),
        address: postalAddress,
        geo,
        sameAs,
        image: `${site.url}/images/og.svg`,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "11:00",
            closes: "20:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Lahore" },
          { "@type": "Country", name: "Pakistan" },
        ],
        currenciesAccepted: "PKR",
        paymentAccepted: "Cash on delivery (Lahore)",
        makesOffer: site.coverage.makes.map((make) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: `${make} genuine Japanese used parts`,
          },
        })),
      },
      {
        "@type": "AutoRepair",
        "@id": `${site.url}/#workshop`,
        name: `${site.name}: Workshop`,
        description:
          "On-site mechanic and electrician. Engine assembly swaps, suspension work and electrical repairs in Bilal Ganj, Lahore.",
        url: `${site.url}/workshop`,
        ...(primaryContact.tel ? { telephone: primaryContact.tel } : {}),
        address: postalAddress,
        geo,
        sameAs,
        parentOrganization: { "@id": `${site.url}/#store` },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "11:00",
            closes: "20:00",
          },
        ],
        areaServed: { "@type": "City", name: "Lahore" },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: ["en", "ur"],
        publisher: { "@id": `${site.url}/#store` },
      },
    ],
  };
}

/** Product schema for a part page. No price — `priceCurrency` only. */
export function productJsonLd(input: {
  name: string;
  description: string;
  slug: string;
  image: string;
  condition: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    url: `${site.url}/parts/${input.slug}`,
    image: `${site.url}${input.image}`,
    itemCondition: "https://schema.org/UsedCondition",
    brand: { "@type": "Brand", name: "Genuine Japanese (OEM)" },
    offers: {
      "@type": "Offer",
      url: `${site.url}/parts/${input.slug}`,
      priceCurrency: "PKR",
      availability: "https://schema.org/InStoreOnly",
      /* No price is published. The client quotes per part on WhatsApp. */
      seller: { "@id": `${site.url}/#store` },
    },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${site.url}${t.path}`,
    })),
  };
}

export { addressOneLine };
