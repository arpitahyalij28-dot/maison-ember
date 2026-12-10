"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { JaliBackground, PaisleyMandalaDivider } from "@/components/IndianMotifs";

export function ReservationCtaBand() {
  const t = useTranslations("ctaBand");

  return (
    <section className="relative border-t border-border bg-surface/65 overflow-hidden editorial-section">
      <JaliBackground />
      <div className="relative z-10 editorial-container">
        <EditorialReveal className="mx-auto max-w-2xl text-center space-y-6">
          <p className="ui-label text-accent">{t("eyebrow")}</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-[0.04em]">
            {t("heading")}
          </h2>
          <PaisleyMandalaDivider className="max-w-xs mx-auto" />
          <p className="text-base text-text-muted leading-relaxed">
            {t("subtext")}
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/book-a-table" className="btn-brass w-full sm:w-auto">
              {t("book")}
            </Link>
            <Link href="/menu" className="btn-brass-outline w-full sm:w-auto">
              {t("menu")}
            </Link>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
