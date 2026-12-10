export interface PrivateEventSpace {
  id: string;
  name: string;
  nameHi: string;
  capacity: string; // REPLACE
  capacityHi: string; // REPLACE
  description: string;
  descriptionHi: string;
}

export const EVENT_SPACES: PrivateEventSpace[] = [
  {
    id: "mehfil-room",
    name: "Private Dining Room",
    nameHi: "प्राइवेट डाइनिंग रूम",
    capacity: "[12–16 Guests] // REPLACE",
    capacityHi: "[12–16 मेहमान] // REPLACE",
    description:
      "A quiet enclosed room for birthdays, anniversaries, kitty parties and family dinners.",
    descriptionHi:
      "जन्मदिन, सालगिरह, किटी पार्टी और पारिवारिक दावत के लिए शांत कमरा।",
  },
  {
    id: "celebration-hall",
    name: "Celebration Section",
    nameHi: "जश्न का हॉल",
    capacity: "[25–40 Guests] // REPLACE",
    capacityHi: "[25–40 मेहमान] // REPLACE",
    description:
      "Suitable for roka ceremonies, engagement dinners and corporate team evenings.",
    descriptionHi:
      "रोका, सगाई की दावत और कॉर्पोरेट डिनर के लिए आरामदायक जगह।",
  },
  {
    id: "full-house",
    name: "Full Restaurant",
    nameHi: "पूरा रेस्टोरेंट",
    capacity: "[60–80 Guests] // REPLACE",
    capacityHi: "[60–80 मेहमान] // REPLACE",
    description:
      "Reserve the whole dining room and open kitchen for small weddings and milestone nights.",
    descriptionHi:
      "छोटी शादी की दावत और बड़े पारिवारिक समारोह के लिए पूरा रेस्टोरेंट।",
  },
];

export const EVENT_TYPES = [
  "Birthday",
  "Anniversary",
  "Kitty Party",
  "Corporate Dinner",
  "Small Wedding / Roka / Engagement",
  "Gift Voucher / UPI Enquiry",
] as const;
