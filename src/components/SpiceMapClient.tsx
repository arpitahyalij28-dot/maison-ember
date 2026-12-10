"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { SPICE_ORIGINS } from "@/content/spice-origins";

export function SpiceMapClient() {
  const t = useTranslations("story");
  const locale = useLocale();
  const isHi = locale === "hi";
  const [selectedId, setSelectedId] = useState<string>(SPICE_ORIGINS[0]?.id ?? "kashmir");

  const activeOrigin =
    SPICE_ORIGINS.find((o) => o.id === selectedId) ?? SPICE_ORIGINS[0];

  return (
    <div className="space-y-10">
      {/* Desktop Interactive SVG Map of India */}
      <div className="hidden md:grid grid-cols-12 gap-10 items-center">
        <div className="col-span-6 flex justify-center">
          <div className="relative w-full max-w-[380px] border border-border bg-background/60 p-6">
            <svg
              viewBox="0 0 360 420"
              role="img"
              aria-label="Map of India showing spice regions"
              className="w-full h-auto"
            >
              {/* Clean stylized silhouette of India */}
              <path
                d="M118 28 L142 26 L156 44 L172 64 L162 84 L182 104 L218 118 L244 122 L274 114 L306 112 L328 128 L316 154 L294 166 L286 190 L268 186 L256 164 L244 176 L248 202 L232 224 L212 246 L192 272 L176 296 L160 326 L146 364 L132 392 L116 376 L104 342 L92 304 L82 268 L74 236 L50 220 L40 198 L66 184 L58 158 L78 134 L94 106 L96 76 L108 50 Z"
                fill="#22302A"
                stroke="#B9925A"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {SPICE_ORIGINS.map((origin) => {
                const isSelected = origin.id === activeOrigin?.id;
                return (
                  <g key={origin.id}>
                    {isSelected && (
                      <circle
                        cx={origin.x}
                        cy={origin.y}
                        r="14"
                        fill="#B9925A"
                        fillOpacity="0.18"
                        stroke="#B9925A"
                        strokeWidth="1"
                      />
                    )}
                    <circle
                      cx={origin.x}
                      cy={origin.y}
                      r={isSelected ? "6.5" : "5"}
                      fill={isSelected ? "#D98B2B" : "#B9925A"}
                      stroke="#15201B"
                      strokeWidth="1.5"
                      tabIndex={0}
                      role="button"
                      aria-label={`${origin.region} (${origin.place}): ${origin.spice}`}
                      onClick={() => setSelectedId(origin.id)}
                      onMouseEnter={() => setSelectedId(origin.id)}
                      onFocus={() => setSelectedId(origin.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(origin.id);
                        }
                      }}
                      className="cursor-pointer transition-transform duration-200 focus:outline-none"
                    />
                  </g>
                );
              })}
            </svg>
            <p className="text-xs text-text-muted text-center pt-3">
              {t("spicesTapHint")}
            </p>
          </div>
        </div>

        <div className="col-span-6 space-y-6">
          {activeOrigin && (
            <div className="border border-accent bg-background/80 p-8 space-y-4">
              <p className="ui-label text-saffron">
                {isHi ? activeOrigin.regionHi : activeOrigin.region} ·{" "}
                {isHi ? activeOrigin.placeHi : activeOrigin.place}
              </p>
              <h3 className="font-serif italic text-3xl text-accent font-normal">
                {isHi ? activeOrigin.spiceHi : activeOrigin.spice}
              </h3>
              <p className="text-base text-text-muted leading-relaxed">
                {isHi ? activeOrigin.noteHi : activeOrigin.note}
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {SPICE_ORIGINS.map((origin) => {
              const isSelected = origin.id === activeOrigin?.id;
              return (
                <button
                  key={origin.id}
                  type="button"
                  onClick={() => setSelectedId(origin.id)}
                  className={`min-h-[44px] px-3.5 py-2 text-xs border transition-colors ${
                    isSelected
                      ? "border-accent bg-accent text-[#15201B] font-medium"
                      : "border-border text-text-muted hover:text-text-primary"
                  }`}
                >
                  {isHi ? origin.regionHi : origin.region}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Card List (< md) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {SPICE_ORIGINS.map((origin) => (
          <div
            key={origin.id}
            className="border border-border bg-background/70 p-5 space-y-2"
          >
            <p className="ui-label text-saffron">
              {isHi ? origin.regionHi : origin.region} ·{" "}
              {isHi ? origin.placeHi : origin.place}
            </p>
            <h3 className="font-serif italic text-2xl text-accent font-normal">
              {isHi ? origin.spiceHi : origin.spice}
            </h3>
            <p className="text-base text-text-muted">
              {isHi ? origin.noteHi : origin.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
