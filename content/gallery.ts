export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  altHi: string;
  caption: string;
  captionHi: string;
  category: "Kitchen" | "Food" | "Interiors" | "Spices" | "Celebrations" | "Drinks";
  aspect: "landscape" | "portrait" | "square";
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "hero-poster",
    src: "/images/hero-poster.jpg",
    alt: "Open tandoor and angithi fire inside Maison Ember kitchen",
    altHi: "मेज़ों एम्बर की रसोई में जलता तंदूर और अंगीठी",
    caption: "Evening fire lit in the tandoor and angithi.",
    captionHi: "शाम के लिए तंदूर और अंगीठी तैयार।",
    category: "Kitchen",
    aspect: "landscape",
  },
  {
    id: "butter-chicken",
    src: "/images/butter-chicken.jpg",
    alt: "Butter Chicken served warm in dark stoneware",
    altHi: "गरमा-गरम बटर चिकन",
    caption: "Butter Chicken finished with white butter and kasuri methi.",
    captionHi: "सफेद मक्खन और कसूरी मेथी के साथ बटर चिकन।",
    category: "Food",
    aspect: "square",
  },
  {
    id: "dining-room",
    src: "/images/dining-room.jpg",
    alt: "Maison Ember main dining room with brass lamps and moss velvet seating",
    altHi: "मेज़ों एम्बर का मुख्य डाइनिंग रूम",
    caption: "The main dining room before evening service.",
    captionHi: "शाम के मेहमानों के लिए तैयार डाइनिंग हॉल।",
    category: "Interiors",
    aspect: "landscape",
  },
  {
    id: "chef-portrait",
    src: "/images/chef-portrait.jpg",
    alt: "Chef checking the glowing charcoal embers at the kitchen fire",
    altHi: "रसोई में कोयले की आँच जांचते शेफ",
    caption: "Reading the coal bed before first seating.",
    captionHi: "शुरुआती मेहमानों से पहले कोयले की आँच की जांच।",
    category: "Kitchen",
    aspect: "portrait",
  },
  {
    id: "dal-makhani",
    src: "/images/dal-makhani.jpg",
    alt: "Slow-cooked black Dal Makhani finished with cream and butter",
    altHi: "धीमी आँच पर पकी दाल मखनी",
    caption: "Slow-cooked black Dal Makhani finished with butter and cream.",
    captionHi: "मक्खन और क्रीम के साथ धीमे पकी दाल मखनी।",
    category: "Food",
    aspect: "square",
  },
  {
    id: "spices-sourcing",
    src: "/images/spices-sourcing.jpg",
    alt: "Whole Indian spices sourced from small farms across India",
    altHi: "भारत के अलग-अलग राज्यों से आए साबुत मसाले",
    caption: "Whole spices from Kashmir, Kerala and Rajasthan.",
    captionHi: "कश्मीर, केरल और राजस्थान के चुनिंदा मसाले।",
    category: "Spices",
    aspect: "landscape",
  },
  {
    id: "private-salon",
    src: "/images/private-salon.jpg",
    alt: "Private celebration dining table lit with brass candlesticks",
    altHi: "पारिवारिक दावत के लिए सजा प्राइवेट डाइनिंग टेबल",
    caption: "Private room arranged for family celebrations.",
    captionHi: "परिवार के खास जश्न के लिए तैयार प्राइवेट कमरा।",
    category: "Celebrations",
    aspect: "landscape",
  },
  {
    id: "drinks-cellar",
    src: "/images/drinks-cellar.jpg",
    alt: "Wine cellar and house drinks selection at Maison Ember",
    altHi: "वाइन और पेय संग्रह",
    caption: "Selected wines and house infusions.",
    captionHi: "चुनिंदा वाइन और घर में तैयार पेय।",
    category: "Drinks",
    aspect: "portrait",
  },
  {
    id: "tandoor-fire",
    src: "/images/tandoor-fire.jpg",
    alt: "Glowing wood and charcoal embers in the tandoor pit",
    altHi: "तंदूर में दहकते कोयले के अंगारे",
    caption: "Clean wood embers before skewers go in.",
    captionHi: "सींक लगने से पहले दहकते हुए कोयले।",
    category: "Kitchen",
    aspect: "portrait",
  },
  {
    id: "galouti-kebab",
    src: "/images/galouti-kebab.jpg",
    alt: "Galouti Kebab and tandoori platter plated on dark stone",
    altHi: "गलौटी कबाब और तंदूरी प्लैटर",
    caption: "Soft Galouti Kebabs straight off the hot tawa.",
    captionHi: "तवे से सीधा परोसे गए नरम गलौटी कबाब।",
    category: "Food",
    aspect: "square",
  },
];
