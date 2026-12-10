import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { JaliBackground, PaisleyMandalaDivider } from "@/components/IndianMotifs";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="relative min-h-[75svh] flex items-center bg-background pt-28 pb-20 overflow-hidden">
      <JaliBackground />
      <div className="relative z-10 editorial-container max-w-2xl text-center space-y-6">
        <p className="ui-label text-accent">{t("eyebrow")}</p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light">
          {t("title")}
        </h1>
        <PaisleyMandalaDivider className="max-w-xs mx-auto" />
        <p className="text-base text-text-muted">{t("subtitle")}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
          <Link href="/" className="btn-brass w-full sm:w-auto">
            {t("homeCta")}
          </Link>
          <Link href="/menu" className="btn-brass-outline w-full sm:w-auto">
            {t("menuCta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
