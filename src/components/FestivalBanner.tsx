import React from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { FESTIVAL_BANNER, isFestivalBannerVisible } from "@/content/festival-banner";
import { DiyaFlameIcon } from "@/components/IndianMotifs";

export async function FestivalBanner() {
  if (!isFestivalBannerVisible(FESTIVAL_BANNER)) return null;

  const locale = await getLocale();
  const isHi = locale === "hi";
  const t = await getTranslations("hero");

  return (
    <aside
      aria-label={isHi ? FESTIVAL_BANNER.titleHi : FESTIVAL_BANNER.title}
      className="border-y border-border bg-surface-elevated/80"
    >
      <div className="editorial-container py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <DiyaFlameIcon className="h-5 w-5 text-saffron shrink-0 mt-0.5 sm:mt-0" />
          <div className="space-y-0.5">
            <p className="text-sm sm:text-base text-text-primary">
              <span className="text-saffron font-normal mr-2">
                {isHi ? FESTIVAL_BANNER.titleHi : FESTIVAL_BANNER.title}:
              </span>
              {isHi ? FESTIVAL_BANNER.textHi : FESTIVAL_BANNER.text}
            </p>
          </div>
        </div>
        <Link
          href={FESTIVAL_BANNER.ctaLink as "/menu"}
          className="inline-flex items-center min-h-[44px] ui-label text-accent hover:text-accent-hover transition-colors shrink-0"
        >
          {t("menuCta")}
        </Link>
      </div>
    </aside>
  );
}
