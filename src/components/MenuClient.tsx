"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  THALI_AND_TASTING,
  type MenuCategoryMeta,
  type MenuItem,
} from "@/content/menu";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { DishPhotoFrame } from "@/components/DishPhotoFrame";
import {
  DietarySquareDot,
  HandiIcon,
  KatoriIcon,
  PaisleyMandalaDivider,
  SpiceChilli,
  TandoorIcon,
  ThaliIcon,
} from "@/components/IndianMotifs";

type DietChoice = "all" | "veg" | "nonVeg";

export function MenuClient({
  availableDishImages,
}: {
  availableDishImages: Record<string, boolean>;
}) {
  const t = useTranslations("menu");
  const locale = useLocale();
  const isHi = locale === "hi";

  const [activeCat, setActiveCat] = useState<string>("thali-tasting");
  const [diet, setDiet] = useState<DietChoice>("all");
  const stickyRef = useRef<HTMLDivElement>(null);
  const catButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const ids = ["thali-tasting", ...MENU_CATEGORIES.map((c) => c.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveCat(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Auto-scroll the active category tab horizontally into view on mobile
  useEffect(() => {
    const btn = catButtonRefs.current[activeCat];
    if (btn) {
      btn.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeCat]);

  function scrollToCategory(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const stickyBottom = stickyRef.current?.getBoundingClientRect().bottom ?? 180;
    const y = el.getBoundingClientRect().top + window.scrollY - stickyBottom - 16;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  function resetAll() {
    setDiet("all");
  }

  const isAllActive = diet === "all";

  function matchesFilter(item: MenuItem): boolean {
    if (diet === "veg" && !item.isVeg) return false;
    if (diet === "nonVeg" && item.isVeg) return false;
    return true;
  }

  function renderMotif(motif: MenuCategoryMeta["motif"]) {
    if (motif === "handi") return <HandiIcon className="h-5 w-5 text-accent shrink-0" />;
    if (motif === "tandoor") return <TandoorIcon className="h-5 w-5 text-accent shrink-0" />;
    if (motif === "thali") return <ThaliIcon className="h-5 w-5 text-accent shrink-0" />;
    return <KatoriIcon className="h-5 w-5 text-accent shrink-0" />;
  }

  const totalMatchingDishes = MENU_ITEMS.filter(matchesFilter).length;

  return (
    <>
      {/* Sticky Category Nav + Filter Buttons */}
      <div
        ref={stickyRef}
        className="sticky top-[calc(4rem+env(safe-area-inset-top))] md:top-20 z-30 border-b border-border bg-background/95 backdrop-blur-md"
      >
        <div className="editorial-container py-2.5 sm:py-3 space-y-2.5 sm:space-y-3">
          <nav
            aria-label="Menu categories"
            className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-1 no-scrollbar"
          >
            <button
              ref={(el) => {
                catButtonRefs.current["thali-tasting"] = el;
              }}
              type="button"
              onClick={() => scrollToCategory("thali-tasting")}
              className={`ui-label whitespace-nowrap min-h-[44px] px-2 border-b transition-colors ${
                activeCat === "thali-tasting"
                  ? "text-accent border-accent"
                  : "text-text-muted border-transparent hover:text-text-primary"
              }`}
            >
              {t("thaliSectionLabel")}
            </button>
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                ref={(el) => {
                  catButtonRefs.current[category.id] = el;
                }}
                type="button"
                onClick={() => scrollToCategory(category.id)}
                className={`ui-label whitespace-nowrap min-h-[44px] px-2 border-b transition-colors ${
                  activeCat === category.id
                    ? "text-accent border-accent"
                    : "text-text-muted border-transparent hover:text-text-primary"
                }`}
              >
                {isHi ? category.titleHi : category.title}
              </button>
            ))}
          </nav>

          {/* Filter buttons: All | Veg | Non-Veg (fits on 1 line at 360px+) */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto" role="group" aria-label="Menu filters">
              <button
                type="button"
                onClick={resetAll}
                aria-pressed={isAllActive}
                className={`min-h-[44px] px-3 sm:px-4 py-2 text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.14em] whitespace-nowrap border transition-colors ${
                  isAllActive
                    ? "border-accent text-[#15201B] bg-accent font-medium"
                    : "border-border text-text-muted hover:text-text-primary"
                }`}
              >
                {t("filters.all")}
              </button>
              <button
                type="button"
                onClick={() => setDiet((prev) => (prev === "veg" ? "all" : "veg"))}
                aria-pressed={diet === "veg"}
                className={`min-h-[44px] px-2.5 sm:px-4 py-2 text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.14em] whitespace-nowrap border transition-colors inline-flex items-center gap-1.5 sm:gap-2 ${
                  diet === "veg"
                    ? "border-accent text-[#15201B] bg-accent font-medium"
                    : "border-border text-text-muted hover:text-text-primary"
                }`}
              >
                <DietarySquareDot isVeg={true} />
                {t("filters.veg")}
              </button>
              <button
                type="button"
                onClick={() => setDiet((prev) => (prev === "nonVeg" ? "all" : "nonVeg"))}
                aria-pressed={diet === "nonVeg"}
                className={`min-h-[44px] px-2.5 sm:px-4 py-2 text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.14em] whitespace-nowrap border transition-colors inline-flex items-center gap-1.5 sm:gap-2 ${
                  diet === "nonVeg"
                    ? "border-accent text-[#15201B] bg-accent font-medium"
                    : "border-border text-text-muted hover:text-text-primary"
                }`}
              >
                <DietarySquareDot isVeg={false} />
                {t("filters.nonVeg")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* THALI AND TASTING MENU (highlighted brass-bordered cards, below filters) */}
      <section id="thali-tasting" className="scroll-mt-44 md:scroll-mt-48 editorial-section pb-12 md:pb-16 bg-background">
        <div className="editorial-container space-y-8">
          <div className="flex items-center gap-3">
            <ThaliIcon className="h-5 w-5 text-accent" />
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              {t("thaliSectionLabel")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ember Veg Thali */}
            <EditorialReveal className="group border border-accent bg-surface/75 p-7 sm:p-9 space-y-5">
              <DishPhotoFrame
                dishId="ember-veg-thali"
                isHi={isHi}
                hasImageFile={Boolean(availableDishImages["ember-veg-thali"])}
                aspectClassName="aspect-[4/5]"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <DietarySquareDot isVeg={true} />
                    <h3 className="font-serif italic text-2xl sm:text-3xl text-accent">
                      {THALI_AND_TASTING.vegThali.name}
                    </h3>
                  </div>
                  <p className="text-xs text-text-muted pl-6">
                    {THALI_AND_TASTING.vegThali.nameHi}
                  </p>
                </div>
                <span className="font-serif italic text-2xl text-accent shrink-0">
                  ₹{THALI_AND_TASTING.vegThali.price.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="text-base text-text-muted leading-relaxed">
                {isHi
                  ? THALI_AND_TASTING.vegThali.descriptionHi
                  : THALI_AND_TASTING.vegThali.description}
              </p>
            </EditorialReveal>

            {/* Ember Non-Veg Thali */}
            <EditorialReveal delay={0.08} className="group border border-accent bg-surface/75 p-7 sm:p-9 space-y-5">
              <DishPhotoFrame
                dishId="ember-non-veg-thali"
                isHi={isHi}
                hasImageFile={Boolean(availableDishImages["ember-non-veg-thali"])}
                aspectClassName="aspect-[4/5]"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <DietarySquareDot isVeg={false} />
                    <h3 className="font-serif italic text-2xl sm:text-3xl text-accent">
                      {THALI_AND_TASTING.nonVegThali.name}
                    </h3>
                  </div>
                  <p className="text-xs text-text-muted pl-6">
                    {THALI_AND_TASTING.nonVegThali.nameHi}
                  </p>
                </div>
                <span className="font-serif italic text-2xl text-accent shrink-0">
                  ₹{THALI_AND_TASTING.nonVegThali.price.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="text-base text-text-muted leading-relaxed">
                {isHi
                  ? THALI_AND_TASTING.nonVegThali.descriptionHi
                  : THALI_AND_TASTING.nonVegThali.description}
              </p>
            </EditorialReveal>
          </div>

          {/* Seven Fires Tasting Menu */}
          <EditorialReveal delay={0.12} className="group border border-accent bg-surface/85 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <DishPhotoFrame
                dishId="seven-fires-tasting"
                isHi={isHi}
                hasImageFile={Boolean(availableDishImages["seven-fires-tasting"])}
                aspectClassName="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 28vw"
              />
            </div>
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-5">
                <div className="space-y-1.5">
                  <p className="ui-label text-saffron">{t("tastingCoursesLabel")}</p>
                  <h3 className="font-serif italic text-3xl sm:text-4xl text-accent">
                    {THALI_AND_TASTING.tastingMenu.name}
                  </h3>
                  <p className="text-sm text-text-muted">
                    {THALI_AND_TASTING.tastingMenu.nameHi}
                  </p>
                </div>
                <div className="md:text-right space-y-1 shrink-0">
                  <p className="font-serif italic text-xl sm:text-2xl text-accent">
                    ₹{THALI_AND_TASTING.tastingMenu.vegPrice.toLocaleString("en-IN")}{" "}
                    {t("filters.veg").toLowerCase()} / ₹
                    {THALI_AND_TASTING.tastingMenu.nonVegPrice.toLocaleString("en-IN")}{" "}
                    {t("filters.nonVeg").toLowerCase()}
                  </p>
                  <p className="text-sm text-text-muted">
                    {t("tastingWineLabel")} ₹
                    {THALI_AND_TASTING.tastingMenu.winePairingPrice.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
              <p className="text-base text-text-muted leading-relaxed">
                {isHi
                  ? THALI_AND_TASTING.tastingMenu.descriptionHi
                  : THALI_AND_TASTING.tastingMenu.description}
              </p>
              <p className="text-sm text-accent">
                {isHi
                  ? THALI_AND_TASTING.tastingMenu.noteHi
                  : THALI_AND_TASTING.tastingMenu.note}
              </p>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="pb-16 md:pb-[112px] bg-background">
        <div className="editorial-container space-y-16 md:space-y-24">
          {totalMatchingDishes === 0 ? (
            <div className="border border-border bg-surface/50 p-10 text-center space-y-4">
              <p className="font-serif text-2xl text-text-primary">
                {t("emptyFilter")}
              </p>
              <button type="button" onClick={resetAll} className="btn-brass-outline">
                {t("filters.all")}
              </button>
            </div>
          ) : (
            MENU_CATEGORIES.map((category) => {
              const items = MENU_ITEMS.filter(
                (item) => item.category === category.id && matchesFilter(item)
              );

              if (items.length === 0) return null;

              return (
                <div key={category.id} id={category.id} className="scroll-mt-44 md:scroll-mt-48">
                  <EditorialReveal>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-border mb-10">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          {renderMotif(category.motif)}
                          <h2 className="font-serif text-3xl sm:text-4xl font-light">
                            {isHi ? category.titleHi : category.title}
                          </h2>
                        </div>
                        {!isHi && (
                          <p className="text-xs text-text-muted pl-8">
                            {category.titleHi}
                          </p>
                        )}
                      </div>
                      <p className="ui-label text-text-muted">
                        {items.length}
                      </p>
                    </div>
                  </EditorialReveal>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    {items.map((item) => {
                      const spiceLabel =
                        item.spiceLevel > 0
                          ? t(`spice.${item.spiceLevel}` as "spice.1" | "spice.2" | "spice.3")
                          : undefined;
                      const isFeaturedPhotoDish =
                        item.tags.includes("chefs-pick") || item.tags.includes("must-try");

                      return (
                        <article
                          key={item.id}
                          className="group space-y-2.5 pb-6 border-b border-border/60"
                        >
                          <div className={isFeaturedPhotoDish ? "flex gap-3 sm:gap-4 items-start" : ""}>
                            {isFeaturedPhotoDish && (
                              <div className="w-20 sm:w-28 shrink-0">
                                <DishPhotoFrame
                                  dishId={item.id}
                                  isHi={isHi}
                                  hasImageFile={Boolean(availableDishImages[item.id])}
                                  aspectClassName="aspect-[4/5]"
                                  sizes="(max-width: 640px) 84px, 112px"
                                />
                              </div>
                            )}

                            <div className="flex-1 min-w-0 space-y-2">
                              <div className="flex items-start justify-between gap-2 sm:gap-4">
                                <div className="space-y-0.5 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <DietarySquareDot isVeg={item.isVeg} />
                                    <h3 className="font-serif italic text-xl sm:text-2xl text-accent font-normal leading-snug">
                                      {item.name}
                                    </h3>
                                    <SpiceChilli
                                      level={item.spiceLevel}
                                      label={spiceLabel}
                                    />
                                  </div>
                                  <p className="text-xs text-text-muted pl-6">
                                    {item.nameHi}
                                  </p>
                                </div>

                                <div className="font-serif italic text-base sm:text-xl text-accent shrink-0 text-right">
                                  {item.priceOptions ? (
                                    <span>
                                      {item.priceOptions
                                        .map(
                                          (opt) =>
                                            `${isHi ? opt.labelHi : opt.label} ₹${opt.price.toLocaleString("en-IN")}`
                                        )
                                        .join(" / ")}
                                    </span>
                                  ) : (
                                    <span>
                                      {isHi ? item.pricePrefixHi : item.pricePrefix}
                                      ₹{item.price?.toLocaleString("en-IN")}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <p className={`text-base text-text-muted leading-relaxed ${isFeaturedPhotoDish ? "sm:pl-6" : "pl-6"}`}>
                                {isHi ? item.descriptionHi : item.description}
                              </p>

                              {(item.tags.length > 0 ||
                                item.isJain ||
                                item.isGlutenFree ||
                                item.seasonal) && (
                                <div className={`pt-1 flex flex-wrap items-center gap-2 ${isFeaturedPhotoDish ? "sm:pl-6" : "pl-6"}`}>
                                  {item.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="border border-saffron/60 bg-saffron/10 px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase text-saffron"
                                    >
                                      {tag === "chefs-pick"
                                        ? t("tags.chefsPick")
                                        : t("tags.mustTry")}
                                    </span>
                                  ))}
                                  {item.isJain && (
                                    <span className="border border-border px-2 py-0.5 text-[10px] tracking-[0.12em] uppercase text-text-muted">
                                      {t("tags.jain")}
                                    </span>
                                  )}
                                  {item.isGlutenFree && (
                                    <span className="border border-border px-2 py-0.5 text-[10px] tracking-[0.12em] uppercase text-text-muted">
                                      {t("tags.gf")}
                                    </span>
                                  )}
                                  {item.seasonal && (
                                    <span className="border border-terracotta/60 px-2 py-0.5 text-[10px] tracking-[0.12em] uppercase text-terracotta">
                                      {isHi ? item.seasonalHi : item.seasonal}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}

          <PaisleyMandalaDivider />

          {/* Zomato / Swiggy Order Buttons + Notes + FSSAI */}
          <div className="border border-border bg-surface/65 p-7 sm:p-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <p className="ui-label text-accent">{t("orderHeading")}</p>
                <p className="text-base text-text-muted">{t("orderSub")}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.links.zomato}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass-outline"
                >
                  {t("orderZomato")}
                </a>
                <a
                  href={siteConfig.links.swiggy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass-outline"
                >
                  {t("orderSwiggy")}
                </a>
              </div>
            </div>

            <div className="brass-divider" />

            <div className="space-y-2 text-sm text-text-muted">
              <p>{t("gstNote")}</p>
              <p>{t("jainNote")}</p>
              <p>{t("allergyNote")}</p>
              <p className="pt-2 text-text-primary">
                {t("fssaiLabel")}: {siteConfig.fssaiNumber}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
