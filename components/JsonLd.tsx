import { SITE } from "@/lib/site-data";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * LocalBusiness + GeneralContractor JSON-LD strictly grounded in Google Search Central docs:
 * https://developers.google.com/search/docs/appearance/structured-data/local-business
 * Note: Self-serving Review/AggregateRating markup is intentionally omitted per Google's Review Snippet policy.
 */
export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GeneralContractor", "HomeAndConstructionBusiness"],
    "@id": `${SITE.url}/#business`,
    name: SITE.brand,
    legalName: SITE.legalName,
    alternateName: "F.C.R. Casa di Fontana Lorenzo",
    description:
      "Impresa edile a Brignano Gera d'Adda (Bergamo) specializzata in ristrutturazioni complete chiavi in mano, nuove costruzioni residenziali, rifacimento tetti e opere esterne in tutta la provincia di Bergamo.",
    url: SITE.url,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    vatID: SITE.vatId,
    taxID: SITE.taxId,
    foundingDate: String(SITE.foundingYear),
    priceRange: "€€€",
    image: `${SITE.url}/images/villa-treviglio/IMG_3489.jpeg`,
    logo: `${SITE.url}/images/logo.png`,
    sameAs: [SITE.googleBusinessProfileUrl],
    founder: {
      "@type": "Person",
      name: SITE.founder,
      jobTitle: "Fondatore e Titolare",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.province,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.address.latitude,
      longitude: SITE.address.longitude,
    },
    areaServed: SITE.areasServed.map((name) => ({
      "@type": name.includes("Provincia") ? "AdministrativeArea" : "City",
      name,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servizi Edili FCR Casa Bergamo",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ristrutturazioni complete chiavi in mano a Bergamo",
            url: `${SITE.url}/ristrutturazioni-bergamo`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Nuove costruzioni residenziali a Bergamo",
            url: `${SITE.url}/nuove-costruzioni-bergamo`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Opere esterne, pavimentazioni e recinzioni a Bergamo",
            url: `${SITE.url}/opere-esterne-bergamo`,
          },
        },
      ],
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: `${SITE.url}${params.path}`,
    provider: {
      "@id": `${SITE.url}/#business`,
    },
    areaServed: SITE.areasServed.map((name) => ({
      "@type": name.includes("Provincia") ? "AdministrativeArea" : "City",
      name,
    })),
  };
}
