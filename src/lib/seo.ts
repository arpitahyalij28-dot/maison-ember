import type { Metadata } from "next";
import { allowIndexing, siteConfig } from "@/config/site";

export function createPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.siteUrl}/${locale}${cleanPath}`,
      languages: {
        en: `${siteConfig.siteUrl}/en${cleanPath}`,
        hi: `${siteConfig.siteUrl}/hi${cleanPath}`,
      },
    },
    openGraph: {
      title: `${title} | ${locale === "hi" ? siteConfig.nameHi : siteConfig.name}`,
      description,
      url: `${siteConfig.siteUrl}/${locale}${cleanPath}`,
      images: [
        {
          url: "/images/hero-poster.jpg",
          width: 1600,
          height: 900,
          alt: "Maison Ember Indian live-fire dining",
        },
      ],
    },
    robots: allowIndexing ? { index: true, follow: true } : { index: false },
  };
}
