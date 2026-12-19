"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  getPhoneHref,
  getWhatsAppHref,
  NAV_ITEMS,
  siteConfig,
} from "@/config/site";
import { DiyaFlameIcon, JaliBackground } from "@/components/IndianMotifs";

export function Footer() {
  const t = useTranslations("footer");
  const navT = useTranslations("nav");
  const commonT = useTranslations("common");
  const locale = useLocale();
  const isHi = locale === "hi";

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError(t("newsletterError"));
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="relative bg-surface border-t border-border overflow-hidden pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-16">
      <JaliBackground />
      <div className="relative z-10 editorial-container py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-serif text-2xl tracking-[0.12em] uppercase text-text-primary min-h-[44px]"
            >
              <DiyaFlameIcon className="h-5 w-5 text-accent" />
              {siteConfig.name}
            </Link>
            <p className="text-base text-text-muted max-w-xs leading-relaxed">
              {t("tagline")}
            </p>
            <div className="space-y-1.5 text-base text-text-muted">
              <p className="text-text-primary">
                {isHi ? siteConfig.addressHi : siteConfig.address}
              </p>
              <p>{isHi ? siteConfig.cityHi : siteConfig.city}</p>
              <div className="pt-2 flex flex-wrap gap-5">
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center min-h-[44px] text-accent hover:text-accent-hover transition-colors"
                >
                  {siteConfig.phone}
                </a>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] text-accent hover:text-accent-hover transition-colors"
                >
                  {commonT("whatsappUs")}
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="ui-label text-accent">{t("hours")}</p>
            <ul className="space-y-3 text-base">
              <li className="flex flex-col">
                <span className="text-text-primary">{t("lunch")}</span>
                <span className="text-sm text-text-muted">{siteConfig.hours.lunch}</span>
              </li>
              <li className="flex flex-col">
                <span className="text-text-primary">{t("dinner")}</span>
                <span className="text-sm text-text-muted">{siteConfig.hours.dinner}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <p className="ui-label text-accent">{t("quickLinks")}</p>
            <ul className="space-y-1 text-base">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-[44px] text-text-muted hover:text-accent transition-colors"
                  >
                    {navT(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book-a-table"
                  className="inline-flex items-center min-h-[44px] text-text-muted hover:text-accent transition-colors"
                >
                  {navT("book")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="ui-label text-accent">{t("newsletter")}</p>
            <p className="text-base text-text-muted">{t("newsletterDesc")}</p>
            {subscribed ? (
              <p
                role="status"
                aria-live="polite"
                className="text-sm text-accent border border-border bg-background/70 p-4"
              >
                {t("newsletterSuccess")}
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3" noValidate>
                <label htmlFor="footer-newsletter" className="sr-only">
                  {t("emailPlaceholder")}
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("emailPlaceholder")}
                  className="w-full min-h-[44px] bg-background border border-border px-4 py-2.5 text-base text-text-primary placeholder:text-text-muted/70 focus:border-accent"
                />
                {error && <p className="text-xs text-terracotta">{error}</p>}
                <button type="submit" className="btn-brass-outline w-full">
                  {t("newsletterCta")}
                </button>
              </form>
            )}
            <div className="pt-2">
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] ui-label text-text-muted hover:text-accent transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="brass-divider mt-12 mb-8" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-text-muted">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {t("rights")}
          </p>
          <p>
            {t("fssai")}: {siteConfig.fssaiNumber}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-text-muted/85">
          <p>{t("portfolioNote")}</p>
          <p className="text-accent">{t("conceptCredit")}</p>
        </div>
      </div>
    </footer>
  );
}
