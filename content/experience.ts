export interface ExperienceSpace {
  id: string;
  name: string;
  nameHi: string;
  capacity: string; // REPLACE
  capacityHi: string; // REPLACE
  description: string;
  descriptionHi: string;
  image: string;
  alt: string;
  altHi: string;
  note?: string;
  noteHi?: string;
}

export const EXPERIENCE_SPACES: ExperienceSpace[] = [
  {
    id: "open-tandoor",
    name: "Open Tandoor Kitchen",
    nameHi: "खुली तंदूर रसोई",
    capacity: "[8 Counter Seats] // REPLACE",
    capacityHi: "[8 काउंटर सीटें] // REPLACE",
    description:
      "Sit beside the glass-lined fire kitchen and watch naans, kebabs and raan cooked fresh over live wood and coal.",
    descriptionHi:
      "काँच के पीछे खुली रसोई के पास बैठें और देखें कि तंदूर में नान, कबाब और रान कैसे ताज़ा पकते हैं।",
    image: "/images/hero-poster.jpg",
    alt: "Open tandoor kitchen glowing with charcoal fire",
    altHi: "जलते हुए कोयले के साथ खुली तंदूर रसोई",
  },
  {
    id: "family-tables",
    name: "Family Tables",
    nameHi: "परिवार के बड़े टेबल",
    capacity: "[Tables for 2 to 10 Guests] // REPLACE",
    capacityHi: "[2 से 10 मेहमानों के टेबल] // REPLACE",
    description:
      "Wide, comfortable seating designed for grandparents, children and unhurried Sunday lunches together.",
    descriptionHi:
      "बड़ों, बच्चों और पूरे परिवार के साथ इत्मीनान से खाने के लिए आरामदायक बड़े टेबल।",
    image: "/images/dining-room.jpg",
    alt: "Comfortable family dining tables lit with brass lamps",
    altHi: "पीतल के लैंप से सजे पारिवारिक डाइनिंग टेबल",
  },
  {
    id: "private-dining",
    name: "Private Dining",
    nameHi: "प्राइवेट डाइनिंग रूम",
    capacity: "[Up to 16 Guests] // REPLACE",
    capacityHi: "[16 मेहमानों तक] // REPLACE",
    description:
      "A quiet enclosed room for birthdays, anniversaries and family milestones with custom thali menus.",
    descriptionHi:
      "जन्मदिन, सालगिरह और खास मौकों के लिए अलग शांत कमरा और मनपसंद थाली मेन्यू।",
    image: "/images/private-salon.jpg",
    alt: "Private dining room arranged for celebration dinners",
    altHi: "खास जश्न के लिए तैयार प्राइवेट डाइनिंग रूम",
  },
];

export const GHAZAL_NIGHTS = {
  availabilityNote: "Live acoustic ghazal and flute nights (if available)",
  availabilityNoteHi: "लाइव ग़ज़ल और बांसुरी की शामें (उपलब्धता के अनुसार)",
  schedule: "[Fridays & Saturdays, 20:00 – 22:30 — if available] // REPLACE",
  scheduleHi: "[शुक्रवार और शनिवार, रात 8:00 – 10:30 — उपलब्धता के अनुसार] // REPLACE",
  description:
    "Soft acoustic ghazals and classical flute played at a gentle volume so conversation at your table remains effortless.",
  descriptionHi:
    "धीमे स्वर में ग़ज़ल और बांसुरी का संगीत—इतना मधुर कि आपकी बातचीत में कोई रुकावट न हो।",
};
