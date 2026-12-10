import React from "react";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { HeroMedia } from "@/components/HeroMedia";
import { FestivalBanner } from "@/components/FestivalBanner";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { DishPhotoFrame } from "@/components/DishPhotoFrame";
import {
  DietarySquareDot,
  JaliBackground,
  PaisleyMandalaDivider,
  SpiceChilli,
} from "@/components/IndianMotifs";
import { MENU_ITEMS, SIGNATURE_DISH_IDS } from "@/content/menu";
import { getAvailableDishImages } from "@/lib/dish-images.server";
import { GUEST_REVIEWS } from "@/content/reviews";
import { siteConfig } from "@/config/site";
import { Star } from "lucide-react";

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = await getLocale();
  const isHi = locale === "hi";
  const t = await getTranslations("home");
  const menuT = await getTranslations("menu");

  const signatureDishes = SIGNATURE_DISH_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id)
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));
  const availableDishImages = getAvailableDishImages();

  return (
    <>
      <HeroMedia />
      <FestivalBanner />

      {/* 3 Signature Dishes */}
      <section className="editorial-section bg-background border-t border-border">
        <div className="editorial-container">
          <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
            <div className="space-y-3 max-w-xl">
              <p className="ui-label text-accent">{t("signatureEyebrow")}</p>
              <h2 className="font-serif section-title font-light">
                {t("signatureTitle")}
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center min-h-[44px] ui-label text-accent hover:text-accent-hover transition-colors border-b border-accent/50 pb-1 self-start md:self-auto"
            >
              {t("seeMenu")}
            </Link>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-8">
            {signatureDishes.map((dish, index) => {
              const badge = dish.tags[0]
                ? dish.tags[0] === "chefs-pick"
                  ? menuT("tags.chefsPick")
                  : menuT("tags.mustTry")
                : undefined;

              return (
                <EditorialReveal key={dish.id} delay={index * 0.1}>
                  <article className="group space-y-5">
                    <DishPhotoFrame
                      dishId={dish.id}
                      isHi={isHi}
                      hasImageFile={Boolean(availableDishImages[dish.id])}
                      aspectClassName="aspect-[4/5]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      badge={badge}
                    />

                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <DietarySquareDot isVeg={dish.isVeg} />
                          <h3 className="font-serif italic text-2xl text-accent font-normal">
                            {dish.name}
                          </h3>
                          <SpiceChilli level={dish.spiceLevel} />
                        </div>
                        <p className="text-xs text-text-muted pl-6">
                          {dish.nameHi}
                        </p>
                      </div>
                      <span className="font-serif italic text-lg text-accent shrink-0">
                        ₹{dish.price?.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="text-base text-text-muted leading-relaxed pl-6">
                      {isHi ? dish.descriptionHi : dish.description}
                    </p>
                  </div>
                </article>
              </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Fire Section */}
      <section className="relative editorial-section bg-surface border-t border-border overflow-hidden">
        <JaliBackground />
        <div className="relative z-10 editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 lg:order-2">
              <ParallaxImage
                src="/images/tandoor-fire.jpg"
                alt={
                  isHi
                    ? "मेज़ों एम्बर के तंदूर और अंगीठी की दहकती आँच"
                    : "Glowing charcoal embers inside Maison Ember tandoor and angithi"
                }
                aspectClassName="aspect-[3/4]"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="border border-border mehrab-arch"
              />
            </div>

            <EditorialReveal className="lg:col-span-6 lg:order-1 space-y-6">
              <p className="ui-label text-accent">{t("fireEyebrow")}</p>
              <h2 className="font-serif section-title font-light">
                {t("fireTitle")}
              </h2>
              <PaisleyMandalaDivider className="max-w-xs" />
              <div className="space-y-5 text-base text-text-muted leading-relaxed">
                <p>{t("firePara1")}</p>
                <p>{t("firePara2")}</p>
              </div>
              <div className="pt-2 flex flex-wrap gap-5 items-center">
                <Link href="/experience" className="btn-brass-outline">
                  {t("fireCta")}
                </Link>
                <Link
                  href="/our-story"
                  className="inline-flex items-center min-h-[44px] ui-label text-accent hover:text-accent-hover transition-colors border-b border-accent/40 pb-1"
                >
                  {t("storyLink")}
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Guest Reviews Strip (Google style placeholder) */}
      <section className="py-16 md:py-24 bg-background border-t border-border">
        <div className="editorial-container">
          <EditorialReveal className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="ui-label text-accent">{t("reviewsEyebrow")}</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-light">
                {t("reviewsTitle")}
              </h2>
              <p className="text-xs text-text-muted">{t("reviewsPlaceholderNote")}</p>
            </div>
            <a
              href={siteConfig.links.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] ui-label text-accent hover:text-accent-hover transition-colors border-b border-accent/40 pb-1 self-start sm:self-auto"
            >
              {t("reviewsLink")}
            </a>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {GUEST_REVIEWS.map((review, idx) => (
              <EditorialReveal
                key={review.id}
                delay={idx * 0.08}
                className="border-t border-border pt-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="ui-label text-accent">{review.source}</p>
                  <span className="inline-flex items-center gap-1 text-xs text-saffron">
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    {review.rating}
                  </span>
                </div>
                <p className="font-serif italic text-lg text-text-primary leading-snug">
                  “{isHi ? review.quoteHi : review.quote}”
                </p>
                <p className="text-sm text-text-muted">{review.author}</p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <ReservationCtaBand />
    </>
  );
}
