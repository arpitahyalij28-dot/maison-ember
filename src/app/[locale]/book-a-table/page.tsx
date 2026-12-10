import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { BookTableClient } from "@/components/BookTableClient";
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
    path: "/book-a-table",
    title: isHi ? "टेबल बुक करें" : "Book a Table",
    description: isHi
      ? `${siteConfig.cityHi} में मेज़ों एम्बर में लंच या परिवार के डिनर के लिए टेबल बुक करें।`
      : `Book a table at Maison Ember for family dinner in ${siteConfig.city} or lunch beside the open tandoor.`,
  });
}

export default async function BookTablePage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const t = await getTranslations("book");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <BookTableClient />
      <ReservationCtaBand />
    </>
  );
}
