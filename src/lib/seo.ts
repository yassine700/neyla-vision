import { company, socials } from "../data/site";

export const SITE_URL = "https://neylaproduction.ma";
const DEFAULT_OG_IMAGE = `${SITE_URL}/hero-poster.webp`;

function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
}

type SeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: string;
  /** Breadcrumb trail after "Accueil", e.g. [{ name: "Nos Services", path: "/nos-services" }] */
  breadcrumbs?: { name: string; path: string }[];
  /** Extra JSON-LD objects for this page (Service, FAQPage, …) */
  schemas?: object[];
};

export function seo({
  title,
  description,
  path,
  image,
  type = "website",
  breadcrumbs,
  schemas = [],
}: SeoInput) {
  const url = absoluteUrl(path);
  const ogImage = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE;
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: company.name },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  meta.push({ property: "og:image", content: ogImage });
  meta.push({ name: "twitter:image", content: ogImage });
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: [
      localBusinessSchema(),
      ...(breadcrumbs?.length ? [breadcrumbSchema(breadcrumbs)] : []),
      ...schemas,
    ].map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  const items = [{ name: "Accueil", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Casablanca" },
      { "@type": "Country", name: "Maroc" },
    ],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.png`,
    image: DEFAULT_OG_IMAGE,
    sameAs: socials.map((social) => social.href),
    description: company.tagline,
    email: company.email,
    telephone: company.phones,
    address: {
      "@type": "PostalAddress",
      streetAddress: "144, Rue Mohamed Smiha, Résidence Jawharat Mohamed Smiha, 6e étage, N° 35",
      addressLocality: "Casablanca",
      addressRegion: "Casablanca-Settat",
      postalCode: "20090",
      addressCountry: "MA",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.geo.lat,
      longitude: company.geo.lng,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${company.geo.lat},${company.geo.lng}`,
    founder: { "@type": "Person", name: "Youssef Maadour", jobTitle: "CEO & Fondateur" },
    areaServed: [
      { "@type": "City", name: "Casablanca" },
      { "@type": "City", name: "Rabat" },
      { "@type": "City", name: "Marrakech" },
      { "@type": "City", name: "Tanger" },
      { "@type": "City", name: "Agadir" },
      { "@type": "City", name: "Fès" },
      { "@type": "Country", name: "Maroc" },
    ],
    knowsAbout: [
      "Production audiovisuelle",
      "Production vidéo",
      "Captation événementielle",
      "Tournage drone",
      "Shooting photo corporate",
      "Communication digitale",
      "Relations presse",
      "Motion design",
    ],
  };
}
