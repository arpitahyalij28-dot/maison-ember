import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { GalleryClient } from "@/components/GalleryClient";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isHi = params.locale === "hi";
  return createPageMetadata({
    locale: params.locale,
    path: "/gallery",
    title: isHi ? "गैलरी" : "Gallery",
    description: isHi
      ? "मेज़ों एम्बर के पकवान, तंदूर और डाइनिंग हॉल की तस्वीरें।"
      : `Gallery of dishes, open tandoor fire and interiors at Maison Ember in ${siteConfig.city}.`,
  });
}

export default async function GalleryPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const t = await getTranslations("gallery");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <GalleryClient />
      <ReservationCtaBand />
    </>
  );
}
