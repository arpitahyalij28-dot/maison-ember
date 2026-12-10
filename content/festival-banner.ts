export interface FestivalBanner {
  active: boolean;
  title: string;
  titleHi: string;
  text: string;
  textHi: string;
  ctaLink: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
}

// Placeholder festive special banner (for Diwali, Holi, Eid, Navratri, Christmas, New Year). // REPLACE
export const FESTIVAL_BANNER: FestivalBanner = {
  active: true,
  title: "Winter & Festive Specials",
  titleHi: "सर्दियों और त्योहारों के खास पकवान",
  text: "Gajar ka Halwa, seasonal thalis and family feast boxes are available this season.",
  textHi: "इस मौसम में गरम गाजर का हलवा, खास थाली और पारिवारिक दावत मेन्यू उपलब्ध है।",
  ctaLink: "/menu",
  startDate: "2026-01-01",
  endDate: "2027-02-28",
};

export function isFestivalBannerVisible(banner: FestivalBanner): boolean {
  if (!banner.active) return false;
  const today = new Date().toISOString().slice(0, 10);
  return today >= banner.startDate && today <= banner.endDate;
}
