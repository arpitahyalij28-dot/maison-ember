"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { GALLERY_IMAGES } from "@/content/gallery";
import { EditorialReveal } from "@/components/MotionPrimitives";

const CATEGORIES = [
  "All",
  "Kitchen",
  "Food",
  "Interiors",
  "Spices",
  "Celebrations",
  "Drinks",
] as const;

export function GalleryClient() {
  const t = useTranslations("gallery");
  const commonT = useTranslations("common");
  const locale = useLocale();
  const isHi = locale === "hi";

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  function handleTouchStart(e: React.TouchEvent) {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch || lightboxIndex === null) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    // Swipe down to close
    if (dy > 70 && Math.abs(dy) > Math.abs(dx)) {
      setLightboxIndex(null);
      return;
    }

    // Swipe left / right to navigate
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
      } else {
        setLightboxIndex(
          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
        );
      }
    }
  }

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section className="editorial-section bg-background">
      <div className="editorial-container space-y-10 sm:space-y-12">
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-4 border-b border-border no-scrollbar"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`min-h-[44px] px-3.5 sm:px-4 py-2 ui-label whitespace-nowrap border transition-colors ${
                selectedCategory === category
                  ? "border-accent text-[#15201B] bg-accent font-medium"
                  : "border-border text-text-muted hover:text-text-primary"
              }`}
            >
              {category === "All" ? t("all") : category}
            </button>
          ))}
        </div>

        {/* 2-column masonry on phones, 3-column on desktop */}
        <div className="columns-2 lg:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === "portrait"
                ? "aspect-[3/4]"
                : item.aspect === "landscape"
                  ? "aspect-[16/10]"
                  : "aspect-square";

            const caption = isHi ? item.captionHi : item.caption;
            const altText = isHi ? item.altHi : item.alt;

            return (
              <EditorialReveal
                key={item.id}
                delay={(idx % 3) * 0.05}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block w-full text-left border border-border bg-surface overflow-hidden"
                  aria-label={caption}
                >
                  <div className={`relative w-full ${aspectClass} overflow-hidden`}>
                    <Image
                      src={item.src}
                      alt={altText}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover editorial-hover-zoom"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent opacity-60 editorial-hover-overlay"
                    />
                  </div>
                  <div className="p-3 sm:p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 border-t border-border">
                    <p className="text-xs sm:text-sm text-text-primary/90 leading-snug">
                      {caption}
                    </p>
                    <span className="ui-label text-accent shrink-0 text-[10px] sm:text-[11px]">
                      {item.category}
                    </span>
                  </div>
                </button>
              </EditorialReveal>
            );
          })}
        </div>
      </div>

      {/* Keyboard + Swipe Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label={isHi ? activeItem.captionHi : activeItem.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-8"
            onClick={() => setLightboxIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="relative w-full max-w-5xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <p className="ui-label text-accent">
                  {activeItem.category} · {lightboxIndex + 1} / {filteredItems.length}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={commonT("close")}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-border text-text-primary hover:border-accent hover:text-accent transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full border border-border bg-surface overflow-hidden">
                <Image
                  src={activeItem.src}
                  alt={isHi ? activeItem.altHi : activeItem.alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="font-serif italic text-lg sm:text-xl text-text-primary">
                  {isHi ? activeItem.captionHi : activeItem.caption}
                </p>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    aria-label={commonT("previous")}
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-border text-text-primary hover:border-accent hover:text-accent transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={commonT("next")}
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-border text-text-primary hover:border-accent hover:text-accent transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
