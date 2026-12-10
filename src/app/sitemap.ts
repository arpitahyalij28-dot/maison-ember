import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/menu",
    "/book-a-table",
    "/our-story",
    "/experience",
    "/gallery",
    "/private-events",
    "/visit",
    "/press",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    for (const locale of ["en", "hi"] as const) {
      entries.push({
        url: `${siteConfig.siteUrl}/${locale}${route}`,
        lastModified: new Date("2026-12-10"),
        changeFrequency: route === "/menu" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : route === "/book-a-table" || route === "/menu" ? 0.9 : 0.7,
        alternates: {
          languages: {
            en: `${siteConfig.siteUrl}/en${route}`,
            hi: `${siteConfig.siteUrl}/hi${route}`,
          },
        },
      });
    }
  }

  return entries;
}
