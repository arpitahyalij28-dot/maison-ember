import type { Metadata } from "next";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { LazyMapClient } from "@/components/LazyMapClient";
import { getPhoneHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isHi = params.locale === "hi";
  return createPageMetadata({
    locale: params.locale,
    path: "/visit",
    title: isHi ? "पता और समय" : "Visit Us",
    description: isHi
      ? `${siteConfig.cityHi} में मेज़ों एम्बर का पता, लंच-डिनर का समय, पार्किंग, कॉल और व्हाट्सऐप।`
      : `Address, opening hours, valet parking, directions and Zomato/Swiggy links for Maison Ember in ${siteConfig.city}.`,
  });
}

export default async function VisitPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = await getLocale();
  const isHi = locale === "hi";
  const t = await getTranslations("visit");
  const commonT = await getTranslations("common");
  const menuT = await getTranslations("menu");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="editorial-section bg-background">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <EditorialReveal className="lg:col-span-5 space-y-7">
              <div className="space-y-2">
                <p className="ui-label text-accent flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("addressLabel")}
                </p>
                <p className="font-serif text-2xl font-light text-text-primary">
                  {isHi ? siteConfig.addressHi : siteConfig.address}
                </p>
                <p className="text-base text-text-muted">
                  {isHi ? siteConfig.cityHi : siteConfig.city}
                </p>
              </div>

              <div className="brass-divider" />

              <div className="space-y-3">
                <p className="ui-label text-accent">{t("hoursLabel")}</p>
                <ul className="space-y-2.5 text-base">
                  <li className="flex justify-between gap-4 border-b border-border/50 pb-2">
                    <span className="text-text-primary">{t("lunchLabel")}</span>
                    <span className="text-text-muted">{siteConfig.hours.lunch}</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b border-border/50 pb-2">
                    <span className="text-text-primary">{t("dinnerLabel")}</span>
                    <span className="text-text-muted">{siteConfig.hours.dinner}</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b border-border/50 pb-2">
                    <span className="text-text-primary">{t("closedLabel")}</span>
                    <span className="text-text-muted">
                      {isHi ? siteConfig.hours.closedDayHi : siteConfig.hours.closedDay}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="ui-label text-accent">{t("parkingLabel")}</p>
                <p className="text-base text-text-muted leading-relaxed">
                  {isHi ? siteConfig.parking.hi : siteConfig.parking.en}
                </p>
              </div>

              <div className="brass-divider" />

              {/* Large Tap-to-Call, WhatsApp, and Get Directions buttons */}
              <div className="flex flex-col gap-3">
                <a href={getPhoneHref()} className="btn-brass gap-2 w-full min-h-[48px] text-center tracking-[0.08em] sm:tracking-[0.14em]">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{commonT("callUs")} · {siteConfig.phone}</span>
                </a>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass-outline gap-2.5 w-full min-h-[48px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {commonT("whatsappUs")}
                </a>
                <a
                  href={siteConfig.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass-outline gap-2.5 w-full min-h-[48px]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  {commonT("getDirections")}
                </a>
              </div>

              <div className="border border-border bg-surface p-5 space-y-3">
                <p className="ui-label text-accent">{t("orderLabel")}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={siteConfig.links.zomato}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brass-outline w-full"
                  >
                    {menuT("orderZomato")}
                  </a>
                  <a
                    href={siteConfig.links.swiggy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brass-outline w-full"
                  >
                    {menuT("orderSwiggy")}
                  </a>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.12} className="lg:col-span-7">
              <LazyMapClient />
            </EditorialReveal>
          </div>
        </div>
      </section>

      <ReservationCtaBand />
    </>
  );
}
