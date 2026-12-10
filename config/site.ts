/**
 * Single source of truth for Maison Ember business details.
 * Replace every value marked // REPLACE before going live.
 */

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://maison-ember.vercel.app")
).replace(/\/$/, "");

export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const siteConfig = {
  name: "Maison Ember",
  nameHi: "मेज़ों एम्बर",
  city: "[CITY]", // REPLACE
  cityHi: "[शहर]", // REPLACE
  address: "[FULL ADDRESS]", // REPLACE
  addressHi: "[पूरा पता]", // REPLACE
  phone: "[+91XXXXXXXXXX]", // REPLACE
  whatsappNumber: "[+91XXXXXXXXXX]", // REPLACE (digits only with country code for wa.me, e.g. 9198XXXXXXXX)
  email: "[EMAIL]", // REPLACE
  chefName: "Arjun Rathore",
  chefNameHi: "अर्जुन राठौर",
  fssaiNumber: "[FSSAI NUMBER]", // REPLACE
  priceRange: "₹₹₹ (approx ₹2,500 for two)",
  priceRangeHi: "₹₹₹ (दो लोगों के लिए लगभग ₹2,500)",
  siteUrl: resolvedSiteUrl,

  hours: {
    lunch: "12:00 – 15:30", // REPLACE
    dinner: "19:00 – 23:30", // REPLACE
    closedDay: "None", // REPLACE
    closedDayHi: "कोई नहीं (प्रतिदिन खुला)", // REPLACE
  },

  parking: {
    en: "[VALET AND PARKING DETAILS — e.g. Free valet at main gate]", // REPLACE
    hi: "[वैलेट और पार्किंग की जानकारी]", // REPLACE
  },

  links: {
    zomato: "https://www.zomato.com/", // REPLACE
    swiggy: "https://www.swiggy.com/", // REPLACE
    instagram: "https://www.instagram.com/", // REPLACE
    googleMaps: "https://maps.google.com/?q=[FULL ADDRESS]", // REPLACE
    googleMapsEmbed: "https://www.google.com/maps?q=India&output=embed", // REPLACE
    googleReviews: "https://www.google.com/maps", // REPLACE
  },

  bookingWidgets: {
    providerLabel: "Dineout / EazyDiner / Zomato", // REPLACE
    embedUrl: "", // REPLACE with your live iframe/widget URL when ready
  },
} as const;

export function getPhoneHref(): string {
  const cleaned = siteConfig.phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : "tel:+910000000000";
}

export function getWhatsAppHref(prefillMessage?: string): string {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const target = digits || "910000000000";
  const text = encodeURIComponent(
    prefillMessage ||
      "Namaste Maison Ember, I would like to book a table."
  );
  return `https://wa.me/${target}?text=${text}`;
}

export const NAV_ITEMS = [
  { key: "menu", href: "/menu" },
  { key: "experience", href: "/experience" },
  { key: "story", href: "/our-story" },
  { key: "gallery", href: "/gallery" },
  { key: "events", href: "/private-events" },
  { key: "press", href: "/press" },
  { key: "visit", href: "/visit" },
] as const;
