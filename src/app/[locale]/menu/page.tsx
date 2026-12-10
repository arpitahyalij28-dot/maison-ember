import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { MenuClient } from "@/components/MenuClient";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { getAvailableDishImages } from "@/lib/dish-images.server";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isHi = params.locale === "hi";
  return createPageMetadata({
    locale: params.locale,
    path: "/menu",
    title: isHi ? "मेन्यू" : "Menu",
    description: isHi
      ? `${siteConfig.cityHi} में मेज़ों एम्बर का पूरा मेन्यू — कबाब, तंदूरी चिकन, दाल मखनी, बटर चिकन और बिरयानी।`
      : `Explore the Maison Ember menu at our tandoori restaurant in ${siteConfig.city}: kebabs, Dal Makhani, Butter Chicken, dum biryani and thalis in INR.`,
  });
}

export default async function MenuPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const t = await getTranslations("menu");
  const availableDishImages = getAvailableDishImages();

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("intro")}
      />
      <MenuClient availableDishImages={availableDishImages} />
      <ReservationCtaBand />
    </>
  );
}
