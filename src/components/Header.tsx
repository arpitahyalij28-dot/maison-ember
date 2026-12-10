"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { NAV_ITEMS, siteConfig } from "@/config/site";
import { DiyaFlameIcon, JaliBackground } from "@/components/IndianMotifs";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, locale]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  function switchLocale(nextLocale: "en" | "hi") {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  }

  const isHome = pathname === "/";
  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-500 ease-editorial ${
        solidHeader
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-gradient-to-b from-background/85 via-background/40 to-transparent border-b border-transparent"
      }`}
    >
      <div className="editorial-container flex h-16 md:h-20 items-center justify-between gap-2 sm:gap-3">
        <Link
          href="/"
          className="group flex items-center gap-2 text-text-primary transition-colors shrink-0 min-h-[44px]"
          aria-label="Maison Ember"
        >
          <DiyaFlameIcon className="h-5 w-5 sm:h-6 sm:w-6 text-accent transition-transform duration-500 group-hover:scale-105" />
          <span className="font-serif text-base sm:text-xl tracking-[0.1em] sm:tracking-[0.12em] uppercase font-normal whitespace-nowrap">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-2 ui-label transition-colors duration-300 whitespace-nowrap ${
                  active ? "text-accent" : "text-text-primary/90 hover:text-accent"
                }`}
              >
                {t(item.key)}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-0 h-[1px] bg-accent transition-all duration-300 ease-editorial ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Language Toggle EN | हिं */}
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center border border-border bg-surface/80"
          >
            <button
              type="button"
              onClick={() => switchLocale("en")}
              aria-pressed={locale === "en"}
              className={`min-h-[44px] min-w-[44px] px-2.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
                locale === "en"
                  ? "text-[#15201B] bg-accent font-medium"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => switchLocale("hi")}
              aria-pressed={locale === "hi"}
              className={`min-h-[44px] min-w-[44px] px-2.5 text-[12px] transition-colors ${
                locale === "hi"
                  ? "text-[#15201B] bg-accent font-medium"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              हिं
            </button>
          </div>

          <Link
            href="/book-a-table"
            className="btn-brass px-4 sm:px-5 text-[11px] whitespace-nowrap hidden sm:inline-flex"
          >
            {t("book")}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-text-primary hover:text-accent transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top))] md:top-[calc(5rem+env(safe-area-inset-top))] bottom-0 z-40 bg-background border-t border-border overflow-y-auto pb-[calc(5rem+env(safe-area-inset-bottom))]"
          >
            <JaliBackground />
            <nav
              aria-label="Mobile navigation"
              className="relative z-10 editorial-container flex flex-col py-6 sm:py-8 gap-2"
            >
              <Link
                href="/book-a-table"
                onClick={() => setMobileOpen(false)}
                className="btn-brass w-full mb-3 sm:hidden"
              >
                {t("book")}
              </Link>
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`min-h-[48px] flex items-center font-serif text-2xl sm:text-3xl tracking-[0.04em] transition-colors border-b border-border py-3 ${
                      active ? "text-accent" : "text-text-primary hover:text-accent"
                    }`}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
              <div className="pt-5 space-y-2 text-sm text-text-muted">
                <p className="ui-label text-accent">
                  {locale === "hi" ? siteConfig.cityHi : siteConfig.city}
                </p>
                <p>{locale === "hi" ? siteConfig.addressHi : siteConfig.address}</p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center min-h-[44px] text-text-primary hover:text-accent transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
