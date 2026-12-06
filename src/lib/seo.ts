import type { Metadata } from "next";
import { siteConfig } from "./site-config";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = siteConfig.ogImage,
  imageAlt = `${siteConfig.name} — Mathura & Vrindavan Pilgrimage Tour Packages`,
  type = "website",
  publishedTime,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl =
    canonicalPath === "/" ? siteConfig.url : `${siteConfig.url}${canonicalPath}`;

  const resolvedTitle = absoluteTitle ? { absolute: title } : title;
  const fullSocialTitle = absoluteTitle
    ? title
    : `${title} | ${siteConfig.name}`;

  return {
    title: resolvedTitle,
    description,
    keywords: [
      "Vrindavan tour packages",
      "Mathura Vrindavan trip",
      "Braj pilgrimage cab",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: fullSocialTitle,
      description,
      url: fullUrl,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      images: [
        {
          url: image,
          alt: imageAlt,
        },
      ],
    },
  };
}
