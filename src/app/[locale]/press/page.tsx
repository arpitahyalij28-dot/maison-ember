import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { DiyaFlameIcon } from "@/components/IndianMotifs";
import { PRESS_AWARDS, PRESS_MENTIONS } from "@/content/press";
import { GUEST_REVIEWS } from "@/content/reviews";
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
    path: "/press",
    title: isHi ? "प्रेस और अवॉर्ड्स" : "Press and Awards",
    description: isHi
      ? "मेज़ों एम्बर के मीडिया लेख, सम्मान और मेहमानों के रिव्यू।"
      : `Press mentions, awards and guest reviews for Maison Ember in ${siteConfig.city}.`,
  });
}

export default async function PressPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = await getLocale();
  const isHi = locale === "hi";
  const t = await getTranslations("press");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="editorial-section bg-background">
        <div className="editorial-container space-y-16">
          {/* Awards */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("awardsTitle")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRESS_AWARDS.map((item, idx) => (
                <EditorialReveal
                  key={item.id}
                  delay={idx * 0.08}
                  className="border border-border bg-surface/65 p-7 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="ui-label text-accent">{item.year}</p>
                    <DiyaFlameIcon className="h-4 w-4 text-accent shrink-0" />
                  </div>
                  <h3 className="font-serif italic text-2xl text-accent font-normal">
                    {isHi
                      ? t(`awards.${item.id}.title`, { city: siteConfig.cityHi })
                      : item.title}
                  </h3>
                  <p className="text-base text-text-primary">{item.giver}</p>
                </EditorialReveal>
              ))}
            </div>
          </div>

          <div className="brass-divider" />

          {/* Media Mentions */}
          <div className="space-y-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("mentionsTitle")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {PRESS_MENTIONS.map((mention, idx) => (
                <EditorialReveal
                  key={mention.id}
                  delay={idx * 0.08}
                  className="border-t border-border pt-7 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                    <a
                      href={mention.href}
                      className="inline-flex items-center min-h-[44px] font-serif italic text-2xl text-accent hover:text-accent-hover transition-colors"
                    >
                      {mention.publication}
                    </a>
                    <span className="ui-label text-accent shrink-0">
                      {isHi ? t(`mentions.${mention.id}.date`) : mention.date}
                    </span>
                  </div>
                  <p className="font-serif italic text-xl text-text-primary leading-snug">
                    “{isHi ? t(`mentions.${mention.id}.quote`) : mention.quote}”
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>

          <div className="brass-divider" />

          {/* Guest Reviews */}
          <div className="space-y-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("reviewsTitle")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {GUEST_REVIEWS.map((review, idx) => (
                <EditorialReveal
                  key={review.id}
                  delay={idx * 0.08}
                  className="border-t border-border pt-7 space-y-3"
                >
                  <p className="ui-label text-accent">
                    {review.source} · {review.rating}
                  </p>
                  <p className="font-serif italic text-xl text-text-primary leading-snug">
                    “{isHi ? review.quoteHi : review.quote}”
                  </p>
                  <p className="text-sm text-text-muted">{review.author}</p>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ReservationCtaBand />
    </>
  );
}
