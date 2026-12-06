import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import {
  packagesData,
  destinationsData,
  blogPostsData,
} from "@/lib/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const buildDate = new Date("2026-12-06T00:00:00.000Z");

  const staticRoutes: Array<{
    route: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { route: "", changeFrequency: "weekly", priority: 1.0 },
    { route: "/packages", changeFrequency: "weekly", priority: 0.9 },
    { route: "/destinations", changeFrequency: "weekly", priority: 0.9 },
    { route: "/about", changeFrequency: "monthly", priority: 0.8 },
    { route: "/gallery", changeFrequency: "monthly", priority: 0.7 },
    { route: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { route: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { route: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { route: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map(
    ({ route, changeFrequency, priority }) => ({
      url: route === "" ? baseUrl : `${baseUrl}${route}`,
      lastModified: buildDate,
      changeFrequency,
      priority,
    })
  );

  const packagePages: MetadataRoute.Sitemap = packagesData.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [pkg.image],
  }));

  const destinationPages: MetadataRoute.Sitemap = destinationsData.map(
    (dest) => ({
      url: `${baseUrl}/destinations/${dest.slug}`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [dest.image],
    })
  );

  const blogPages: MetadataRoute.Sitemap = blogPostsData.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [post.image],
  }));

  return [...staticPages, ...packagePages, ...destinationPages, ...blogPages];
}
