import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { PageHeader } from "@/components/PageHeader";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { JaliBackground } from "@/components/IndianMotifs";
import { EXPERIENCE_SPACES, GHAZAL_NIGHTS } from "@/content/experience";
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
    path: "/experience",
    title: isHi ? "हमारा अनुभव" : "The Experience",
    description: isHi
      ? "मेज़ों एम्बर में खुली तंदूर रसोई, बड़े पारिवारिक टेबल, प्राइवेट डाइनिंग रूम और ग़ज़ल की शामें।"
      : `Experience Maison Ember in ${siteConfig.city}: open tandoor kitchen, family tables, private dining and acoustic ghazal evenings.`,
  });
}

export default async function ExperiencePage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = await getLocale();
  const isHi = locale === "hi";
  const t = await getTranslations("experience");
  const navT = await getTranslations("nav");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="editorial-section bg-background">
        <div className="editorial-container space-y-16">
          <EditorialReveal className="space-y-3 max-w-xl">
            <p className="ui-label text-accent">{t("spacesEyebrow")}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("spacesTitle")}
            </h2>
          </EditorialReveal>

          <div className="space-y-14">
            {EXPERIENCE_SPACES.map((space, idx) => (
              <EditorialReveal
                key={space.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-border pt-10"
              >
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden border border-border bg-surface group mehrab-arch">
                    <Image
                      src={space.image}
                      alt={isHi ? space.altHi : space.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover editorial-hover-zoom"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <p className="ui-label text-accent">
                    {isHi ? space.capacityHi : space.capacity}
                  </p>
                  <h3 className="font-serif text-3xl font-light">
                    {isHi ? space.nameHi : space.name}
                  </h3>
                  <p className="text-base text-text-muted leading-relaxed">
                    {isHi ? space.descriptionHi : space.description}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={space.id === "private-dining" ? "/private-events" : "/book-a-table"}
                      className="inline-flex items-center min-h-[44px] ui-label text-accent hover:text-accent-hover transition-colors border-b border-accent/40 pb-1"
                    >
                      {space.id === "private-dining" ? navT("events") : navT("book")}
                    </Link>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ghazal / Live Music Nights (marked if available) */}
      <section className="relative editorial-section bg-surface border-t border-border overflow-hidden">
        <JaliBackground />
        <div className="relative z-10 editorial-container">
          <EditorialReveal className="border border-accent bg-background/80 p-8 sm:p-12 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="ui-label text-saffron">{t("ghazalEyebrow")}</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                {isHi ? GHAZAL_NIGHTS.availabilityNoteHi : GHAZAL_NIGHTS.availabilityNote}
              </h2>
              <p className="ui-label text-accent">
                {isHi ? GHAZAL_NIGHTS.scheduleHi : GHAZAL_NIGHTS.schedule}
              </p>
              <p className="text-base text-text-muted leading-relaxed pt-1">
                {isHi ? GHAZAL_NIGHTS.descriptionHi : GHAZAL_NIGHTS.description}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/book-a-table" className="btn-brass w-full sm:w-auto">
                {navT("book")}
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      <ReservationCtaBand />
    </>
  );
}
