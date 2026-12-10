import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { SpiceMapClient } from "@/components/SpiceMapClient";
import {
  DiyaFlameIcon,
  HandiIcon,
  JaliBackground,
  KatoriIcon,
  PaisleyMandalaDivider,
  TandoorIcon,
} from "@/components/IndianMotifs";
import { ATITHI_PROMISES, CHEF_JOURNEY, THREE_FIRES } from "@/content/story";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { Flame, HeartHandshake, Sparkles, Utensils } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isHi = params.locale === "hi";
  return createPageMetadata({
    locale: params.locale,
    path: "/our-story",
    title: isHi ? "हमारी कहानी" : "Our Story",
    description: isHi
      ? "मेज़ों एम्बर की कहानी — घर की रसोई से कोयले और तंदूर की आँच तक, देश भर के मसाले और अतिथि देवो भव।"
      : `The story of Maison Ember in ${siteConfig.city}: family recipes, spices from across India, tandoor fire and Atithi Devo Bhava.`,
  });
}

export default async function OurStoryPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = await getLocale();
  const isHi = locale === "hi";
  const t = await getTranslations("story");

  const promiseIcons = [HeartHandshake, Sparkles, Utensils, DiyaFlameIcon];

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("openingHeadline")}
      />

      {/* a) OPENING */}
      <section className="editorial-section bg-background">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <ParallaxImage
                src="/images/chef-portrait.jpg"
                alt={
                  isHi
                    ? `${siteConfig.chefNameHi} कोयले की आँच जांचते हुए`
                    : `${siteConfig.chefName} tending the live fire at Maison Ember`
                }
                aspectClassName="aspect-[3/4]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="border border-border mehrab-arch"
              />
            </div>

            <EditorialReveal className="lg:col-span-7 space-y-6">
              <p className="ui-label text-accent">
                {isHi ? siteConfig.chefNameHi : siteConfig.chefName}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-[1.12]">
                {t("openingHeadline")}
              </h2>
              <p className="text-lg text-accent">{t("openingHindi")}</p>
              <PaisleyMandalaDivider className="max-w-xs" />
              <p className="text-base sm:text-lg text-text-muted leading-relaxed">
                {t("openingText")}
              </p>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* b) THE CHEF'S JOURNEY (vertical timeline with thin brass line) */}
      <section className="editorial-section bg-surface border-t border-border">
        <div className="editorial-container max-w-4xl">
          <EditorialReveal className="space-y-3 mb-14">
            <p className="ui-label text-accent">{t("journeyEyebrow")}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("journeyTitle")}
            </h2>
          </EditorialReveal>

          <div className="relative pl-8 sm:pl-12 border-l border-accent/40 space-y-12">
            {CHEF_JOURNEY.map((step, idx) => (
              <EditorialReveal key={step.id} delay={idx * 0.08} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[38.5px] sm:-left-[54.5px] top-1.5 h-3 w-3 rounded-full border border-accent bg-background"
                />
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-serif italic text-2xl sm:text-3xl text-accent font-normal">
                      {isHi ? step.phaseHi : step.phase}
                    </h3>
                    {(isHi ? step.yearOrPlaceHi : step.yearOrPlace) && (
                      <span className="ui-label text-text-muted">
                        {isHi ? step.yearOrPlaceHi : step.yearOrPlace}
                      </span>
                    )}
                  </div>
                  <p className="text-base text-text-muted leading-relaxed max-w-2xl">
                    {isHi ? step.textHi : step.text}
                  </p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* c) FAMILY RECIPES */}
      <section className="editorial-section bg-background border-t border-border">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <EditorialReveal className="lg:col-span-6 space-y-5">
              <p className="ui-label text-accent">{t("recipesEyebrow")}</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                {t("recipesHeadline")}
              </h2>
              <p className="text-base sm:text-lg text-text-muted leading-relaxed">
                {t("recipesText")}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="lg:col-span-6">
              <div className="notebook-paper border border-accent/40 p-6 sm:p-12 shadow-lg relative">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-6 sm:left-10 w-[1px] bg-terracotta/45"
                />
                <div className="pl-4 sm:pl-8 space-y-4">
                  <p className="ui-label text-accent">Family Notebook</p>
                  <p className="font-serif italic text-2xl sm:text-3xl text-text-primary leading-relaxed">
                    {t("recipesHandwrittenHi")}
                  </p>
                  <p className="text-sm text-text-muted">
                    Dal Makhani · Shahi Tukda
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* d) WHERE OUR SPICES COME FROM */}
      <section className="relative editorial-section bg-surface border-t border-border overflow-hidden">
        <JaliBackground />
        <div className="relative z-10 editorial-container space-y-10">
          <EditorialReveal className="max-w-2xl space-y-3">
            <p className="ui-label text-accent">{t("spicesEyebrow")}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("spicesTitle")}
            </h2>
          </EditorialReveal>

          <SpiceMapClient />

          <EditorialReveal className="pt-4 border-t border-border">
            <p className="text-base text-text-primary/90 max-w-2xl">
              {t("spicesClosing")}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* e) OUR FIRE */}
      <section className="editorial-section bg-background border-t border-border">
        <div className="editorial-container space-y-12">
          <EditorialReveal className="space-y-3 max-w-xl">
            <p className="ui-label text-accent">{t("fireEyebrow")}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("fireTitle")}
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {THREE_FIRES.map((fire, idx) => (
              <EditorialReveal
                key={fire.id}
                delay={idx * 0.08}
                className="border border-border bg-surface/60 p-8 space-y-4"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center border border-accent/50 text-accent">
                  {fire.id === "tandoor" ? (
                    <TandoorIcon className="h-5 w-5" />
                  ) : fire.id === "angithi" ? (
                    <Flame className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <HandiIcon className="h-5 w-5" />
                  )}
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif italic text-3xl text-accent font-normal">
                    {isHi ? fire.nameHi : fire.name}
                  </h3>
                  {!isHi && (
                    <p className="text-xs text-text-muted">{fire.nameHi}</p>
                  )}
                </div>
                <p className="text-base text-text-muted leading-relaxed">
                  {isHi ? fire.descriptionHi : fire.description}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* d) A NOTE FROM THE CHEF */}
      <section className="editorial-section bg-background border-t border-border">
        <div className="editorial-container max-w-3xl text-center">
          <EditorialReveal className="space-y-6">
            <p className="ui-label text-accent">{t("chefNoteEyebrow")}</p>
            <div aria-hidden="true" className="font-serif text-6xl leading-none text-accent/70">
              “
            </div>
            <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl font-light text-text-primary leading-snug">
              {t("chefNoteQuote")}
            </blockquote>
            <p className="ui-label text-accent pt-2">
              {isHi ? siteConfig.chefNameHi : siteConfig.chefName}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* f) ATITHI DEVO BHAVA */}
      <section className="editorial-section bg-surface border-t border-border">
        <div className="editorial-container space-y-12">
          <EditorialReveal className="max-w-2xl space-y-4">
            <p className="ui-label text-accent">{t("atithiEyebrow")}</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light">
              {t("atithiTitle")}
            </h2>
            <p className="text-lg text-accent">{t("atithiHindi")}</p>
            <p className="text-base text-text-muted">{t("atithiIntro")}</p>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ATITHI_PROMISES.map((promise, idx) => {
              const IconComp = promiseIcons[idx % promiseIcons.length] ?? KatoriIcon;
              return (
                <EditorialReveal
                  key={promise.id}
                  delay={idx * 0.08}
                  className="border border-border bg-background/60 p-6 space-y-4"
                >
                  <IconComp className="h-5 w-5 text-accent" aria-hidden="true" />
                  <p className="text-base text-text-primary leading-relaxed">
                    {isHi ? promise.textHi : promise.text}
                  </p>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* g) CLOSING CTA */}
      <ReservationCtaBand />
    </>
  );
}
