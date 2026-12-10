import React from "react";
import {
  Tiro_Devanagari_Hindi,
  Noto_Sans_Devanagari,
} from "next/font/google";

const tiroHindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro-hindi",
  display: "swap",
});

const notoHindi = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-noto-hindi",
  display: "swap",
});

export function HindiFontStyle() {
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `:root { --font-tiro-hindi: ${tiroHindi.style.fontFamily}; --font-noto-hindi: ${notoHindi.style.fontFamily}; }`,
      }}
    />
  );
}

export const hindiFontClassNames = `${tiroHindi.variable} ${notoHindi.variable}`;
