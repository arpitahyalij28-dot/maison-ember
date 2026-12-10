"use client";

import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site";

export function LazyMapClient() {
  const t = useTranslations("visit");
  const [loaded, setLoaded] = useState(false);

  // Auto-load lazily on desktop; stay click-to-load on mobile (< 768px) to save 4G data
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches) {
      setLoaded(true);
    }
  }, []);

  if (!loaded) {
    return (
      <div className="relative aspect-[4/3] w-full border border-border bg-surface flex flex-col items-center justify-center p-6 text-center space-y-4">
        <MapPin className="h-7 w-7 text-accent" aria-hidden="true" />
        <p className="text-sm text-text-muted max-w-xs">{t("mapHelper")}</p>
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="btn-brass-outline"
        >
          {t("mapPlaceholder")}
        </button>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full border border-border bg-surface overflow-hidden">
      <iframe
        title={`Google Map for ${siteConfig.name}`}
        src={siteConfig.links.googleMapsEmbed}
        className="h-full w-full border-0 grayscale contrast-125 opacity-85"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
