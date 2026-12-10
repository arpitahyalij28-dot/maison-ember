export type FeaturedDishImageId =
  | "butter-chicken"
  | "dal-makhani"
  | "galouti-kebab"
  | "raan-e-ember"
  | "ember-mixed-grill"
  | "lucknowi-gosht-dum-biryani"
  | "gulab-jamun-rabdi"
  | "ember-veg-thali"
  | "ember-non-veg-thali"
  | "seven-fires-tasting";

export interface DishImageEntry {
  src: string;
  alt: string;
  altHi: string;
}

/**
 * Single manifest mapping each featured dish ID to its own unique portrait WebP photo.
 * One dish = one unique image file in /public/images/menu/.
 */
export const DISH_IMAGES: Record<FeaturedDishImageId, DishImageEntry> = {
  "butter-chicken": {
    src: "/images/menu/butter-chicken.webp",
    alt: "Butter chicken in a copper handi finished with white butter and cream",
    altHi: "तांबे की हांडी में सफेद मक्खन और क्रीम के साथ बटर चिकन",
  },
  "dal-makhani": {
    src: "/images/menu/dal-makhani.webp",
    alt: "Slow-cooked black dal makhani with a swirl of cream in a copper handi",
    altHi: "तांबे की हांडी में मक्खन और क्रीम के साथ धीमी आँच की दाल मखनी",
  },
  "galouti-kebab": {
    src: "/images/menu/galouti-kebab.webp",
    alt: "Soft Lucknowi galouti kebabs on small saffron parathas with mint chutney",
    altHi: "छोटे केसर पराठों और पुदीना चटनी के साथ नरम लखनवी गलौटी कबाब",
  },
  "raan-e-ember": {
    src: "/images/menu/raan-e-ember.webp",
    alt: "Whole slow-roasted Raan-e-Ember lamb leg on a dark stone platter",
    altHi: "गहरे पत्थर की थाली में धीमी आँच पर भुनी साबुत रान-ए-एम्बर",
  },
  "ember-mixed-grill": {
    src: "/images/menu/ember-mixed-grill.webp",
    alt: "Charcoal-grilled Ember Mixed Grill platter of tikkas, seekh and prawns",
    altHi: "कोयले पर सिंके टिक्का, सीख कबाब और झींगों का एम्बर मिक्स्ड ग्रिल प्लैटर",
  },
  "lucknowi-gosht-dum-biryani": {
    src: "/images/menu/lucknowi-gosht-dum-biryani.webp",
    alt: "Layered Lucknowi gosht dum biryani served in a copper handi",
    altHi: "तांबे की हांडी में दम पर पकी लखनवी गोश्त दम बिरयानी",
  },
  "gulab-jamun-rabdi": {
    src: "/images/menu/gulab-jamun-rabdi.webp",
    alt: "Warm gulab jamun resting in chilled saffron rabdi inside a brass katori",
    altHi: "पीतल की कटोरी में ठंडी केसर रबड़ी के साथ गरम गुलाब जामुन",
  },
  "ember-veg-thali": {
    src: "/images/menu/ember-veg-thali.webp",
    alt: "Ember Veg Thali with brass katoris of dal, curries, rice, bread and mithai",
    altHi: "पीतल की कटोरी में दाल, सब्ज़ी, चावल, रोटी और मिठाई के साथ शाकाहारी थाली",
  },
  "ember-non-veg-thali": {
    src: "/images/menu/ember-non-veg-thali.webp",
    alt: "Ember Non-Veg Thali with brass katoris of kebab, curries, rice, bread and dessert",
    altHi: "पीतल की कटोरी में कबाब, करी, चावल, नान और मिठाई के साथ मांसाहारी थाली",
  },
  "seven-fires-tasting": {
    src: "/images/menu/seven-fires-tasting.webp",
    alt: "Seven Fires Tasting Menu courses served in brass and copper vessels",
    altHi: "पीतल और तांबे के बर्तनों में परोसा गया सात आँच चखने का मेन्यू",
  },
};

export function getDishImageEntry(id: string): DishImageEntry | null {
  if (id in DISH_IMAGES) {
    return DISH_IMAGES[id as FeaturedDishImageId];
  }
  return null;
}
