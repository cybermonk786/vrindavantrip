import { siteConfig } from "./site-config";
import type { BlogPost, Destination, FAQItem, TourPackage } from "./constants";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function getAbsoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath === "/"
    ? siteConfig.url
    : `${siteConfig.url}${normalizedPath}`;
}

export function getTravelAgencySchema(): Record<string, unknown> {
  const sameAs = [siteConfig.socials.instagram, siteConfig.socials.whatsapp].filter(
    Boolean
  );

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteConfig.url}/#travelagency`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: getAbsoluteUrl(siteConfig.logo),
    image: getAbsoluteUrl(siteConfig.ogImage),
    description: siteConfig.description,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    priceRange: siteConfig.priceRange,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mathura",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 27.4924,
      longitude: 77.6737,
    },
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
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Vrindavan" },
      { "@type": "City", name: "Mathura" },
      { "@type": "City", name: "Gokul" },
      { "@type": "Place", name: "Govardhan" },
      { "@type": "City", name: "Barsana" },
      { "@type": "City", name: "Nandgaon" },
      { "@type": "City", name: "Agra" },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function getWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteConfig.url}/#travelagency`,
    },
  };
}

export function getTouristTripSchema(pkg: TourPackage): Record<string, unknown> {
  const packageUrl = getAbsoluteUrl(`/packages/${pkg.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.seoDescription,
    url: packageUrl,
    image: pkg.image,
    touristType: ["Pilgrims", "Families", "Cultural Travelers"],
    provider: {
      "@type": "TravelAgency",
      "@id": `${siteConfig.url}/#travelagency`,
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: siteConfig.phoneRaw,
    },
    itinerary: {
      "@type": "ItemList",
      itemListElement: pkg.itinerary.map((step, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: step,
      })),
    },
    offers: {
      "@type": "Offer",
      url: packageUrl,
      priceCurrency: "INR",
      price: String(pkg.numericPrice),
      availability: "https://schema.org/InStock",
      validFrom: "2026-01-01",
    },
  };
}

export function getTouristAttractionSchema(
  dest: Destination
): Record<string, unknown> {
  const destinationUrl = getAbsoluteUrl(`/destinations/${dest.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: dest.name,
    description: dest.longDescription,
    url: destinationUrl,
    image: dest.image,
    address: {
      "@type": "PostalAddress",
      streetAddress: dest.location,
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    isAccessibleForFree: true,
    publicAccess: true,
  };
}

export function getFAQPageSchema(faqs: FAQItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbListSchema(
  items: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(item.href),
    })),
  };
}

export function getBlogPostingSchema(post: BlogPost): Record<string, unknown> {
  const postUrl = getAbsoluteUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "TravelAgency",
      "@id": `${siteConfig.url}/#travelagency`,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: getAbsoluteUrl(siteConfig.logo),
      },
    },
  };
}
