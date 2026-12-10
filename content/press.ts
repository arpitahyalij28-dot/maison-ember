import { siteConfig } from "@/config/site";

// SAMPLE CONTENT — replace with real awards before launch.

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  giver: string;
}

export interface PressMention {
  id: string;
  publication: string;
  quote: string;
  date: string;
  href: string;
}

export const PRESS_AWARDS: AwardItem[] = [
  {
    id: "award-1",
    year: "2025",
    title: "Best Live-Fire Kitchen",
    giver: "The Saffron Table Awards",
  },
  {
    id: "award-2",
    year: "2025",
    title: `Top 10 Fine Dining Restaurants in ${siteConfig.city}`,
    giver: "Spice Route Dining Guide",
  },
  {
    id: "award-3",
    year: "2024",
    title: "Best New Indian Restaurant",
    giver: "Tandoor & Table Honours",
  },
  {
    id: "award-4",
    year: "2024",
    title: "Chef of the Year (Indian Cuisine)",
    giver: "Ember & Oak Culinary Circle",
  },
  {
    id: "award-5",
    year: "2024",
    title: "Best Dal Makhani in the City",
    giver: "The Gourmet Patrika Readers' Choice",
  },
];

export const PRESS_MENTIONS: PressMention[] = [
  {
    id: "mention-1",
    publication: "The Saffron Table",
    quote: "Butter chicken that tastes like someone's home, only better.",
    date: "March 2025",
    href: "#",
  },
  {
    id: "mention-2",
    publication: "Spice Route Dining Guide",
    quote: "The Raan-e-Ember is worth the trip on its own.",
    date: "January 2025",
    href: "#",
  },
  {
    id: "mention-3",
    publication: "Masala Monthly",
    quote: "A calm, beautiful room where the fire does the talking.",
    date: "November 2024",
    href: "#",
  },
  {
    id: "mention-4",
    publication: "The Gourmet Patrika",
    quote: "Their galouti kebab melts before you can describe it.",
    date: "September 2024",
    href: "#",
  },
  {
    id: "mention-5",
    publication: "Thali & Tales",
    quote: "Warm service, honest food, and a dal you will remember.",
    date: "July 2024",
    href: "#",
  },
];
