import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { allowIndexing, siteConfig } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MobileQuickBar } from "@/components/MobileQuickBar";
import { MotionProvider, ScrollProgressBar } from "@/components/MotionPrimitives";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-dm-sans",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isHi = params.locale === "hi";
  const title = isHi
    ? `${siteConfig.nameHi} | ${siteConfig.cityHi} में लाइव-फायर भारतीय रेस्टोरेंट`
    : `${siteConfig.name} | Best Indian Restaurant in ${siteConfig.city}`;
  const description = isHi
    ? `${siteConfig.cityHi} में तंदूर, अंगीठी और दम पर पका असली हिंदुस्तानी खाना। परिवार के साथ डिनर और खास जश्न के लिए बेहतरीन जगह।`
    : `Maison Ember is a tandoori restaurant in ${siteConfig.city} for live-fire Indian food, slow-cooked curries and family dinner in ${siteConfig.city}.`;

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: {
      default: title,
      template: isHi ? `%s | ${siteConfig.nameHi}` : `%s | ${siteConfig.name}`,
    },
    description,
    keywords: [
      `best Indian restaurant in ${siteConfig.city}`,
      `tandoori restaurant in ${siteConfig.city}`,
      `family dinner in ${siteConfig.city}`,
      siteConfig.name,
      siteConfig.nameHi,
    ],
    alternates: {
      canonical: `${siteConfig.siteUrl}/${params.locale}`,
      languages: {
        en: `${siteConfig.siteUrl}/en`,
        hi: `${siteConfig.siteUrl}/hi`,
      },
    },
    openGraph: {
      type: "website",
      locale: isHi ? "hi_IN" : "en_IN",
      url: `${siteConfig.siteUrl}/${params.locale}`,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: "/images/hero-poster.jpg",
          width: 1600,
          height: 900,
          alt: "Maison Ember open tandoor and angithi kitchen",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-poster.jpg"],
    },
    robots: allowIndexing ? { index: true, follow: true } : { index: false },
  };
}

function buildRestaurantJsonLd(locale: string) {
  const [lunchOpen = "12:00", lunchClose = "15:30"] = siteConfig.hours.lunch
    .split("–")
    .map((s) => s.trim());
  const [dinnerOpen = "19:00", dinnerClose = "23:30"] = siteConfig.hours.dinner
    .split("–")
    .map((s) => s.trim());

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    alternateName: siteConfig.nameHi,
    url: `${siteConfig.siteUrl}/${locale}`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    servesCuisine: ["Indian", "North Indian", "Tandoori", "Mughlai"],
    priceRange: siteConfig.priceRange,
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, UPI",
    acceptsReservations: "True",
    hasMenu: `${siteConfig.siteUrl}/${locale}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: siteConfig.city,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: lunchOpen,
        closes: lunchClose,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: dinnerOpen,
        closes: dinnerClose,
      },
    ],
    image: `${siteConfig.siteUrl}/images/hero-poster.jpg`,
    sameAs: [siteConfig.links.instagram],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!routing.locales.includes(params.locale as "en" | "hi")) {
    notFound();
  }

  setRequestLocale(params.locale);
  const messages = await getMessages();
  const isHi = params.locale === "hi";

  let hindiFontMarkup: React.ReactNode = null;
  let hindiClassVars = "";
  if (isHi) {
    const mod = await import("@/components/HindiFontProvider");
    const HindiFontStyle = mod.HindiFontStyle;
    hindiFontMarkup = <HindiFontStyle />;
    hindiClassVars = mod.hindiFontClassNames;
  }

  const jsonLd = buildRestaurantJsonLd(params.locale);

  return (
    <html
      lang={params.locale}
      className={`${cormorant.variable} ${dmSans.variable} ${hindiClassVars}`.trim()}
    >
      <head>
        <link rel="preload" as="image" href="/images/hero-poster.jpg" />
        {hindiFontMarkup}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-text-primary antialiased">
        <NextIntlClientProvider messages={messages}>
          <MotionProvider>
            <ScrollProgressBar />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:text-[#15201B] focus:px-4 focus:py-2 ui-label"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
            <FloatingWhatsApp />
            <MobileQuickBar />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
