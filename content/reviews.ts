export interface GuestReview {
  id: string;
  author: string; // REPLACE
  source: string; // REPLACE
  rating: string;
  quote: string;
  quoteHi: string;
}

// Placeholder guest reviews — replace with verified Google reviews before launch. // REPLACE
export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "review-1",
    author: "[GUEST NAME 1] // REPLACE",
    source: "Google Review",
    rating: "5.0",
    quote:
      "The Dal Makhani and Butter Chicken tasted just like old family feasts. Calm room and very kind staff.",
    quoteHi:
      "दाल मखनी और बटर चिकन का स्वाद बिल्कुल घर की पुरानी दावत जैसा था। शांत माहौल और अच्छा स्टाफ।",
  },
  {
    id: "review-2",
    author: "[GUEST NAME 2] // REPLACE",
    source: "Google Review",
    rating: "5.0",
    quote:
      "We brought our parents for a Sunday lunch. They made separate Jain dishes without any fuss.",
    quoteHi:
      "हम माता-पिता के साथ रविवार के लंच पर आए थे। जैन खाना बड़े प्यार से अलग बनाया गया।",
  },
  {
    id: "review-3",
    author: "[GUEST NAME 3] // REPLACE",
    source: "Google Review",
    rating: "4.9",
    quote:
      "Galouti Kebab melts right away and the garlic naan comes hot straight from the tandoor.",
    quoteHi:
      "गलौटी कबाब मुँह में घुल जाते हैं और तंदूर से सीधा गरम नान आता है।",
  },
  {
    id: "review-4",
    author: "[GUEST NAME 4] // REPLACE",
    source: "Google Review",
    rating: "5.0",
    quote:
      "Warm lighting, generous portions and no loud music. You can actually talk and enjoy your food.",
    quoteHi:
      "धीमी रोशनी, भरपूर खाना और शांत संगीत। यहाँ बैठकर आराम से बात और भोजन दोनों का आनंद आता है।",
  },
];
