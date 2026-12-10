"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { JaliBackground } from "@/components/IndianMotifs";

interface NetworkInformationLike {
  saveData?: boolean;
}

export function HeroMedia() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isHi = locale === "hi";
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [loadDesktopVideo, setLoadDesktopVideo] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktopViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);
  const activeParallax = isDesktopViewport && !shouldReduceMotion;

  // Load hero background video ONLY after page load, ONLY on desktop (>=1024px),
  // and NEVER when prefers-reduced-motion or Save-Data is active.
  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === "undefined") return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const nav = navigator as Navigator & { connection?: NetworkInformationLike };
    const saveData = Boolean(nav.connection?.saveData);

    if (!isDesktop || saveData) return;

    const activateVideo = () => setLoadDesktopVideo(true);
    if (document.readyState === "complete") {
      activateVideo();
    } else {
      window.addEventListener("load", activateVideo, { once: true });
      return () => window.removeEventListener("load", activateVideo);
    }
  }, [shouldReduceMotion]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] items-end md:items-center overflow-hidden bg-background pt-20 pb-16 sm:pb-20 md:pt-24 md:pb-0"
    >
      <motion.div
        style={activeParallax ? { y: mediaY } : undefined}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-poster.jpg"
          alt={
            isHi
              ? "मेज़ों एम्बर की खुली तंदूर और अंगीठी रसोई"
              : "Maison Ember open clay tandoor and charcoal angithi fire"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {loadDesktopVideo && !videoError && !shouldReduceMotion && (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-poster.jpg"
            onError={() => setVideoError(true)}
            className="hidden lg:block absolute inset-0 h-full w-full object-cover opacity-80"
            aria-hidden="true"
          >
            <source src="/video/tandoor-loop.mp4" type="video/mp4" />
          </video>
        )}

        <JaliBackground className="z-[1]" />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-t from-background via-background/60 to-background/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-r from-background/90 via-background/45 to-transparent"
        />
      </motion.div>

      <motion.div
        style={activeParallax ? { opacity: contentOpacity } : undefined}
        className="editorial-container relative z-10 py-6 sm:py-10 md:py-24"
      >
        <div className="max-w-2xl space-y-4 sm:space-y-6">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0.98, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="ui-label text-accent"
          >
            {isHi ? siteConfig.cityHi : siteConfig.city}
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0.98, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif hero-title font-light tracking-[0.04em] text-text-primary"
          >
            {t("headline")}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0.98, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-xl text-accent"
          >
            {t("hindiLine")}
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0.98, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-text-primary/90 max-w-lg font-light"
          >
            {t("subline")}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.98, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2"
          >
            <Link href="/book-a-table" className="btn-brass text-center">
              {t("bookCta")}
            </Link>
            <Link href="/menu" className="btn-brass-outline text-center">
              {t("menuCta")}
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
