"use client";

import React, { useState } from "react";
import Image from "next/image";
import { getDishImageEntry } from "@/content/images";
import { HandiIcon, JaliBackground } from "@/components/IndianMotifs";

interface DishPhotoFrameProps {
  dishId: string;
  isHi: boolean;
  hasImageFile: boolean;
  aspectClassName?: string;
  sizes?: string;
  badge?: string;
  className?: string;
}

export function DishPhotoFrame({
  dishId,
  isHi,
  hasImageFile,
  aspectClassName = "aspect-[4/5]",
  sizes = "(max-width: 768px) 100vw, 33vw",
  badge,
  className = "",
}: DishPhotoFrameProps) {
  const [imgError, setImgError] = useState(false);
  const entry = getDishImageEntry(dishId);
  const showImage = Boolean(entry && hasImageFile && !imgError);

  return (
    <div
      className={`relative overflow-hidden bg-surface border border-border mehrab-arch ${aspectClassName} ${className}`}
    >
      {showImage && entry ? (
        <>
          <Image
            src={entry.src}
            alt={isHi ? entry.altHi : entry.alt}
            fill
            sizes={sizes}
            onError={() => setImgError(true)}
            className="object-cover editorial-hover-zoom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent opacity-70 editorial-hover-overlay"
          />
        </>
      ) : (
        <div
          aria-label={entry ? (isHi ? entry.altHi : entry.alt) : undefined}
          className="relative flex h-full w-full items-center justify-center bg-surface"
        >
          <JaliBackground />
          <HandiIcon className="relative z-10 h-11 w-11 text-accent/80" />
        </div>
      )}

      {badge && (
        <span className="absolute top-4 right-4 z-10 border border-saffron/70 bg-background/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-saffron">
          {badge}
        </span>
      )}
    </div>
  );
}
