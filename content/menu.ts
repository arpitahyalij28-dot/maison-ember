export type MenuCategoryId =
  | "starters"
  | "tandoor-grill"
  | "curries-veg"
  | "curries-non-veg"
  | "biryani-rice"
  | "breads"
  | "desserts"
  | "drinks";

export interface PriceOption {
  label: string;
  labelHi: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  price?: number;
  priceOptions?: PriceOption[];
  pricePrefix?: string;
  pricePrefixHi?: string;
  category: MenuCategoryId;
  isVeg: boolean;
  spiceLevel: 0 | 1 | 2 | 3;
  isJain: boolean;
  isGlutenFree: boolean;
  tags: ("chefs-pick" | "must-try")[];
  seasonal?: string;
  seasonalHi?: string;
  image?: string;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  title: string;
  titleHi: string;
  motif: "katori" | "tandoor" | "handi" | "thali";
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: "starters",
    title: "Starters — Kebabs and Tikkas",
    titleHi: "शुरुआत — कबाब और टिक्का",
    motif: "katori",
  },
  {
    id: "tandoor-grill",
    title: "Tandoor and Grill",
    titleHi: "तंदूर और अंगीठी",
    motif: "tandoor",
  },
  {
    id: "curries-veg",
    title: "Curries — Veg",
    titleHi: "सब्ज़ियां और दाल (शाकाहारी)",
    motif: "handi",
  },
  {
    id: "curries-non-veg",
    title: "Curries — Non-Veg",
    titleHi: "करी और हांडी (मांसाहारी)",
    motif: "handi",
  },
  {
    id: "biryani-rice",
    title: "Biryani and Rice",
    titleHi: "बिरयानी और चावल",
    motif: "handi",
  },
  {
    id: "breads",
    title: "Breads — Naan, Roti, Kulcha",
    titleHi: "नान, रोटी और कुलचा",
    motif: "tandoor",
  },
  {
    id: "desserts",
    title: "Desserts — Mithai",
    titleHi: "मिठाई",
    motif: "katori",
  },
  {
    id: "drinks",
    title: "Drinks — Lassi, Chai, Mocktails, Wine",
    titleHi: "लस्सी, चाय, मॉकटेल्स और वाइन",
    motif: "katori",
  },
];

// All prices below are placeholders — update directly in this file. // REPLACE
export const THALI_AND_TASTING = {
  vegThali: {
    name: "Ember Veg Thali",
    nameHi: "शाकाहारी थाली",
    price: 1495, // REPLACE
    description:
      "A full meal on one plate. Starter, two curries, dal, rice, bread, raita and dessert.",
    descriptionHi:
      "एक थाली में पूरा भोजन। स्टार्टर, दो सब्ज़ी, दाल, चावल, रोटी, रायता और मिठाई।",
    isVeg: true,
    isJain: true,
  },
  nonVegThali: {
    name: "Ember Non-Veg Thali",
    nameHi: "मांसाहारी थाली",
    price: 1795, // REPLACE
    description:
      "A full meal on one plate. Kebab starter, two curries, dal, rice, bread, raita and dessert.",
    descriptionHi:
      "एक थाली में पूरा भोजन। कबाब, दो करी, दाल, चावल, रोटी, रायता और मिठाई।",
    isVeg: false,
    isJain: false,
  },
  tastingMenu: {
    name: "Seven Fires Tasting Menu",
    nameHi: "सात आँच",
    courses: 7,
    vegPrice: 3500, // REPLACE
    nonVegPrice: 3900, // REPLACE
    winePairingPrice: 2200, // REPLACE
    description:
      "A slow evening through our kitchen. Each course meets a different fire.",
    descriptionHi:
      "हमारी रसोई की इत्मीनान भरी सैर। हर व्यंजन एक अलग आँच पर पका हुआ।",
    note: "Please book a day in advance.",
    noteHi: "कृपया एक दिन पहले बुक करें।",
  },
};

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS — KEBABS AND TIKKAS
  {
    id: "galouti-kebab",
    name: "Galouti Kebab",
    nameHi: "गलौटी कबाब",
    description:
      "Soft minced lamb kebabs that melt in the mouth. Served on small saffron parathas.",
    descriptionHi:
      "मुँह में घुल जाने वाले नरम मटन कबाब। छोटे केसर पराठों के साथ परोसे जाते हैं।",
    price: 695,
    category: "starters",
    isVeg: false,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: false,
    tags: ["must-try"],
  },
  {
    id: "murgh-malai-tikka",
    name: "Murgh Malai Tikka",
    nameHi: "मुर्ग मलाई टिक्का",
    description: "Chicken in cream, cheese and cardamom. Mild, juicy and smoky.",
    descriptionHi:
      "क्रीम, चीज़ और छोटी इलायची में बना चिकन। हल्का मसाला, नरम और सुगंधित।",
    price: 645,
    category: "starters",
    isVeg: false,
    spiceLevel: 0,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "mutton-seekh-kebab",
    name: "Mutton Seekh Kebab",
    nameHi: "मटन सीख कबाब",
    description:
      "Hand-minced lamb skewered with fresh coriander, ginger and warm spices over charcoal.",
    descriptionHi:
      "ताज़े धनिये, अदरक और मसालों के साथ कोयले पर सिंका नरम मटन सीख कबाब।",
    price: 725,
    category: "starters",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "amritsari-fish-tikka",
    name: "Amritsari Fish Tikka",
    nameHi: "अमृतसरी फ़िश टिक्का",
    description:
      "Fresh river fish marinated in ajwain, lemon and yellow chilli. Roasted crisp in the tandoor.",
    descriptionHi:
      "अजवाइन, नींबू और पीली मिर्च के साथ तंदूर में सिकी ताज़ी मछली।",
    price: 745,
    category: "starters",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "paneer-tikka-angithi",
    name: "Paneer Tikka Angithi",
    nameHi: "पनीर टिक्का अंगीठी",
    description:
      "Soft house paneer, bell peppers and onions charred on the open coal angithi.",
    descriptionHi:
      "ताज़ा पनीर, शिमला मिर्च और प्याज़ कोयले की खुली अंगीठी पर भुना हुआ।",
    price: 545,
    category: "starters",
    isVeg: true,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "dahi-ke-kebab",
    name: "Dahi ke Kebab",
    nameHi: "दही के कबाब",
    description:
      "Crisp outside, creamy hung curd inside with green chilli and fresh herbs.",
    descriptionHi:
      "बाहर से कुरकुरे और अंदर से मखमली दही, हरी मिर्च और धनिये के स्वाद के साथ।",
    price: 495,
    category: "starters",
    isVeg: true,
    spiceLevel: 1,
    isJain: true,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "bharwan-tandoori-aloo",
    name: "Bharwan Tandoori Aloo",
    nameHi: "भरवां तंदूरी आलू",
    description:
      "Scooped potatoes stuffed with spiced paneer, cashews and raisins, baked in clay.",
    descriptionHi:
      "पनीर, काजू और किशमिश से भरे आलू, तंदूर में सुनहरे सिके हुए।",
    price: 475,
    category: "starters",
    isVeg: true,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },

  // TANDOOR AND GRILL
  {
    id: "raan-e-ember",
    name: "Raan-e-Ember",
    nameHi: "रान",
    description:
      "Whole leg of lamb, marinated overnight and slow-roasted for hours. Serves three to four.",
    descriptionHi:
      "रात भर मसालों में रखकर घंटों धीमे भुनी हुई साबुत मटन रान। तीन से चार लोगों के लिए।",
    price: 2450,
    category: "tandoor-grill",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: ["chefs-pick"],
  },
  {
    id: "tandoori-chicken",
    name: "Tandoori Chicken",
    nameHi: "तंदूरी चिकन",
    description:
      "Classic bone-in chicken marinated in curd and Kashmiri chilli, roasted over live embers.",
    descriptionHi:
      "दही और कश्मीरी मिर्च में सना चिकन, कोयले की आँच पर भुना हुआ।",
    priceOptions: [
      { label: "Half", labelHi: "हाफ", price: 695 },
      { label: "Full", labelHi: "फुल", price: 1195 },
    ],
    category: "tandoor-grill",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "tandoori-prawns",
    name: "Tandoori Prawns",
    nameHi: "तंदूरी झींगे",
    description:
      "Juicy prawns glazed in mustard oil, garlic and warm coastal spices.",
    descriptionHi:
      "सरसों के तेल, लहसुन और मसालों के साथ तंदूर किए गए ताज़े झींगे।",
    price: 1295,
    category: "tandoor-grill",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "ember-mixed-grill",
    name: "Ember Mixed Grill",
    nameHi: "मिक्स्ड ग्रिल",
    description:
      "A generous platter of chicken tikka, seekh kebab, fish tikka and tandoori prawns for sharing.",
    descriptionHi:
      "चिकन टिक्का, सीख कबाब, फिश टिक्का और झींगों का मिल-बांट कर खाने वाला प्लैटर।",
    price: 1695,
    category: "tandoor-grill",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: ["must-try"],
  },
  {
    id: "tandoori-phool",
    name: "Tandoori Phool",
    nameHi: "तंदूरी फूलगोभी",
    description:
      "A whole cauliflower, roasted in the tandoor until golden and smoky.",
    descriptionHi:
      "साबुत फूलगोभी, तंदूर में सुनहरी और धुएँदार सुगंध के साथ भुनी हुई।",
    price: 545,
    category: "tandoor-grill",
    isVeg: true,
    spiceLevel: 1,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "achari-paneer-tikka",
    name: "Achari Paneer Tikka",
    nameHi: "अचारी पनीर टिक्का",
    description:
      "Tangy pickle-spiced paneer cubes grilled over charcoal with bold mustard notes.",
    descriptionHi:
      "अचार के चटपटे मसालों और राई के स्वाद वाला कोयले पर सिका पनीर।",
    price: 575,
    category: "tandoor-grill",
    isVeg: true,
    spiceLevel: 3,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "angithi-soya-chaap",
    name: "Angithi Soya Chaap",
    nameHi: "अंगीठी सोया चाप",
    description:
      "Tender soya chaap basted with butter, cream and roasted spices over hot coals.",
    descriptionHi:
      "मक्खन, क्रीम और भुने मसालों के साथ अंगीठी पर सिकी सोया चाप।",
    price: 495,
    category: "tandoor-grill",
    isVeg: true,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: false,
    tags: [],
  },

  // CURRIES — VEG
  {
    id: "dal-makhani",
    name: "Dal Makhani",
    nameHi: "दाल मखनी",
    description:
      "Slow-cooked black dal, finished with butter and cream. Rich, smoky, comforting.",
    descriptionHi:
      "धीमी आँच पर पकी काली दाल, मक्खन और क्रीम के साथ। स्वादिष्ट और सुकून देने वाली।",
    price: 525,
    category: "curries-veg",
    isVeg: true,
    spiceLevel: 1,
    isJain: true,
    isGlutenFree: true,
    tags: ["must-try"],
  },
  {
    id: "paneer-lababdar",
    name: "Paneer Lababdar",
    nameHi: "पनीर लबाबदार",
    description:
      "Soft paneer simmered in a rich tomato and cashew gravy, finished with fresh cream.",
    descriptionHi:
      "टमाटर और काजू की मखमली ग्रेवी में पका ताज़ा पनीर, क्रीम के साथ।",
    price: 595,
    category: "curries-veg",
    isVeg: true,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "methi-malai-matar",
    name: "Methi Malai Matar",
    nameHi: "मेथी मलाई मटर",
    description:
      "Sweet green peas and fresh fenugreek leaves in a gentle white cashew gravy.",
    descriptionHi:
      "ताज़ी हरी मटर और मेथी के पत्ते, काजू और मलाई की हल्की मीठी ग्रेवी में।",
    price: 545,
    category: "curries-veg",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "gatte-ki-sabzi",
    name: "Gatte ki Sabzi",
    nameHi: "गट्टे की सब्ज़ी",
    description:
      "Rajasthani gram-flour dumplings cooked in spiced curd gravy with hing and cumin.",
    descriptionHi:
      "बेसन के नरम गट्टे, दही, हींग और जीरे की पारंपरिक राजस्थानी ग्रेवी में।",
    price: 495,
    category: "curries-veg",
    isVeg: true,
    spiceLevel: 2,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "kashmiri-dum-aloo",
    name: "Kashmiri Dum Aloo",
    nameHi: "कश्मीरी दम आलू",
    description:
      "Baby potatoes slow-cooked in a fragrant curd, fennel and dry ginger gravy.",
    descriptionHi:
      "सौंफ, सोंठ और दही की खुशबूदार ग्रेवी में धीमे दम पर पके छोटे आलू।",
    price: 525,
    category: "curries-veg",
    isVeg: true,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },

  // CURRIES — NON-VEG
  {
    id: "butter-chicken",
    name: "Butter Chicken",
    nameHi: "बटर चिकन",
    description:
      "Tandoor-roasted chicken in a smooth tomato and butter gravy. Gentle and rich.",
    descriptionHi:
      "तंदूर में सिका चिकन, टमाटर और मक्खन की मखमली ग्रेवी में। हल्का और भरपूर स्वाद।",
    price: 695,
    category: "curries-non-veg",
    isVeg: false,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: true,
    tags: ["chefs-pick"],
  },
  {
    id: "laal-maas",
    name: "Laal Maas",
    nameHi: "लाल मास",
    description:
      "Rajasthani mutton curry with Mathania chillies. Fiery and bold.",
    descriptionHi:
      "मथानिया लाल मिर्च के साथ धीमे पकी राजस्थानी मटन करी। तीखी और दमदार।",
    price: 895,
    category: "curries-non-veg",
    isVeg: false,
    spiceLevel: 3,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "kashmiri-rogan-josh",
    name: "Kashmiri Rogan Josh",
    nameHi: "रोगन जोश",
    description:
      "Tender lamb braised slowly with Kashmiri red chilli, fennel and cardamom.",
    descriptionHi:
      "कश्मीरी मिर्च, सौंफ और इलायची के साथ धीमी आँच पर पका नरम मटन।",
    price: 865,
    category: "curries-non-veg",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "murgh-handi",
    name: "Murgh Handi",
    nameHi: "मुर्ग हांडी",
    description:
      "Homestyle chicken curry slow-cooked in a sealed clay handi with roasted whole spices.",
    descriptionHi:
      "मिट्टी की हांडी में साबुत मसालों के साथ धीमे पकी घर जैसी चिकन करी।",
    price: 725,
    category: "curries-non-veg",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "malabar-prawn-curry",
    name: "Malabar Prawn Curry",
    nameHi: "मालाबार झींगा करी",
    description:
      "Coastal prawns simmered in coconut milk, curry leaves, ginger and kokum.",
    descriptionHi:
      "नारियल के दूध, करी पत्ते और कोकम के साथ बनी मालाबार झींगा करी।",
    price: 1095,
    category: "curries-non-veg",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },

  // BIRYANI AND RICE
  {
    id: "lucknowi-gosht-dum-biryani",
    name: "Lucknowi Gosht Dum Biryani",
    nameHi: "लखनवी गोश्त दम बिरयानी",
    description:
      "Mutton and long-grain rice, sealed in a handi and slow-cooked on dum. Served with raita.",
    descriptionHi:
      "हांडी में बंद कर धीमे दम पर पका मटन और बासमती चावल। रायते के साथ।",
    price: 895,
    category: "biryani-rice",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: ["must-try"],
  },
  {
    id: "hyderabadi-murgh-dum-biryani",
    name: "Hyderabadi Murgh Dum Biryani",
    nameHi: "हैदराबादी मुर्ग बिरयानी",
    description:
      "Spiced chicken layered with saffron rice, crisp fried onions and fresh mint.",
    descriptionHi:
      "केसर चावल, भुने प्याज़ और पुदीने की खुशबू के साथ दम पर पकी चिकन बिरयानी।",
    price: 795,
    category: "biryani-rice",
    isVeg: false,
    spiceLevel: 2,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "subz-dum-biryani",
    name: "Subz Dum Biryani",
    nameHi: "सब्ज़ दम बिरयानी",
    description:
      "Seasonal vegetables and paneer cooked on dum with basmati rice, rose water and mint.",
    descriptionHi:
      "ताज़ी सब्ज़ियों और पनीर के साथ दम पर पकी खुशबूदार बासमती बिरयानी।",
    price: 625,
    category: "biryani-rice",
    isVeg: true,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "jeera-rice",
    name: "Jeera Rice",
    nameHi: "जीरा राइस",
    description:
      "Fluffy aged basmati rice tempered lightly with roasted cumin and desi ghee.",
    descriptionHi: "भुने जीरे और शुद्ध देसी घी के तड़के वाले खिले बासमती चावल।",
    price: 295,
    category: "biryani-rice",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "steamed-basmati",
    name: "Steamed Basmati",
    nameHi: "सादा चावल",
    description: "Light, fragrant steamed long-grain Himalayan basmati rice.",
    descriptionHi: "हल्के और खुशबूदार सादे बासमती चावल।",
    price: 245,
    category: "biryani-rice",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },

  // BREADS — NAAN, ROTI, KULCHA
  {
    id: "butter-naan",
    name: "Butter Naan",
    nameHi: "बटर नान",
    description:
      "Soft tandoori flatbread blistered over live heat and brushed with salted butter.",
    descriptionHi: "तंदूर में सिका नरम नान, मक्खन के साथ गरमा-गरम।",
    price: 125,
    category: "breads",
    isVeg: true,
    spiceLevel: 0,
    isJain: false,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "garlic-naan",
    name: "Garlic Naan",
    nameHi: "गार्लिक नान",
    description:
      "Hand-stretched naan topped with chopped roasted garlic, coriander and butter.",
    descriptionHi: "कटे हुए लहसुन, हरे धनिये और मक्खन से सजा तंदूरी नान।",
    price: 145,
    category: "breads",
    isVeg: true,
    spiceLevel: 0,
    isJain: false,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "cheese-chilli-naan",
    name: "Cheese Chilli Naan",
    nameHi: "चीज़ चिली नान",
    description:
      "Warm tandoori naan stuffed with melted cheese and mild green chillies.",
    descriptionHi: "पिघले हुए चीज़ और हल्की हरी मिर्च की भरावन वाला गरम नान।",
    price: 195,
    category: "breads",
    isVeg: true,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "tandoori-roti",
    name: "Tandoori Roti",
    nameHi: "तंदूरी रोटी",
    description: "Whole-wheat flatbread baked crisp on the clay tandoor wall.",
    descriptionHi: "साबुत गेहूँ के आटे की ताज़ा तंदूरी रोटी।",
    price: 75,
    category: "breads",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "laccha-paratha",
    name: "Laccha Paratha",
    nameHi: "लच्छा पराठा",
    description:
      "Crisp, multi-layered whole-wheat paratha brushed with desi ghee.",
    descriptionHi: "देसी घी में बनी परतदार और खस्ता लच्छा पराठा।",
    price: 125,
    category: "breads",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "amritsari-kulcha",
    name: "Amritsari Kulcha",
    nameHi: "अमृतसरी कुलचा",
    description:
      "Flaky stuffed bread filled with spiced potato, pomegranate seeds and coriander.",
    descriptionHi: "आलू, अनारदाना और धनिये से भरा कुरकुरा अमृतसरी कुलचा।",
    price: 195,
    category: "breads",
    isVeg: true,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "missi-roti",
    name: "Missi Roti",
    nameHi: "मिस्सी रोटी",
    description:
      "Earthy gram-flour and whole-wheat roti spiced with carom seeds and green chilli.",
    descriptionHi: "बेसन, आटे, अजवाइन और हल्की मिर्च से बनी पारंपरिक मिस्सी रोटी।",
    price: 95,
    category: "breads",
    isVeg: true,
    spiceLevel: 1,
    isJain: false,
    isGlutenFree: false,
    tags: [],
  },

  // DESSERTS — MITHAI
  {
    id: "gulab-jamun-rabdi",
    name: "Gulab Jamun with Rabdi",
    nameHi: "गुलाब जामुन रबड़ी",
    description:
      "Warm, soft khoya dumplings in cardamom syrup served over chilled saffron rabdi.",
    descriptionHi: "गरमा-गरम नरम गुलाब जामुन, ठंडी केसर रबड़ी के साथ।",
    price: 345,
    category: "desserts",
    isVeg: true,
    spiceLevel: 0,
    isJain: false,
    isGlutenFree: false,
    tags: ["must-try"],
  },
  {
    id: "shahi-tukda",
    name: "Shahi Tukda",
    nameHi: "शाही टुकड़ा",
    description:
      "Ghee-toasted bread soaked in saffron syrup and topped with thick rabdi and nuts.",
    descriptionHi:
      "देसी घी में तली ब्रेड, केसर चाशनी, गाढ़ी रबड़ी और मेवों के साथ।",
    price: 395,
    category: "desserts",
    isVeg: true,
    spiceLevel: 0,
    isJain: false,
    isGlutenFree: false,
    tags: [],
  },
  {
    id: "kesar-pista-kulfi",
    name: "Kesar Pista Kulfi",
    nameHi: "केसर पिस्ता कुल्फी",
    description:
      "Slow-reduced milk kulfi flavoured with Kashmiri saffron and roasted pistachios.",
    descriptionHi: "गाढ़े दूध, कश्मीरी केसर और पिस्ते से बनी पारंपरिक कुल्फी।",
    price: 345,
    category: "desserts",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "phirni-clay-pot",
    name: "Phirni in a clay pot",
    nameHi: "फिरनी",
    description:
      "Chilled ground-rice pudding set in earthen bowls with rose water and cardamom.",
    descriptionHi: "मिट्टी के कुल्हड़ में जमी ठंडी फिरनी, गुलाब जल और इलायची के साथ।",
    price: 325,
    category: "desserts",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "gajar-ka-halwa",
    name: "Gajar ka Halwa",
    nameHi: "गाजर का हलवा",
    description:
      "Sweet red winter carrots slow-cooked with milk, desi ghee, khoya and almonds.",
    descriptionHi: "सर्दियों की लाल गाजर, दूध, देसी घी और खोये से बना गरम हलवा।",
    price: 375,
    category: "desserts",
    isVeg: true,
    spiceLevel: 0,
    isJain: false,
    isGlutenFree: true,
    tags: [],
    seasonal: "Winter only",
    seasonalHi: "केवल सर्दियों में",
  },

  // DRINKS — LASSI, CHAI, MOCKTAILS, WINE
  {
    id: "lassi",
    name: "Lassi: sweet, salted or mango",
    nameHi: "लस्सी",
    description:
      "Freshly churned thick curd lassi, served chilled in your choice of sweet, salted or mango.",
    descriptionHi:
      "ताज़े दही की गाढ़ी लस्सी—मीठी, नमकीन या आम के स्वाद में।",
    price: 225,
    category: "drinks",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "masala-chai",
    name: "Masala Chai",
    nameHi: "मसाला चाय",
    description:
      "Strong Assam tea brewed slowly with crushed fresh ginger, cardamom and milk.",
    descriptionHi: "असम की चाय, ताज़े अदरक और हरी इलायची के साथ धीमी उबली हुई।",
    price: 145,
    category: "drinks",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "aam-panna",
    name: "Aam Panna",
    nameHi: "आम पन्ना",
    description:
      "Roasted green mango cooler with fresh mint, roasted cumin and black salt.",
    descriptionHi: "भुने कच्चे आम, पुदीने, जीरे और काले नमक से बना ताज़ा पेय।",
    price: 195,
    category: "drinks",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "kokum-cooler",
    name: "Kokum Cooler",
    nameHi: "कोकम कूलर",
    description:
      "Tangy coastal kokum berry drink balanced with jaggery, lime and sparkling water.",
    descriptionHi: "खट्टा-मीठा कोकम शरबत, गुड़, नींबू और सोडा के साथ।",
    price: 275,
    category: "drinks",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "ember-smoke",
    name: "Ember Smoke",
    nameHi: "एम्बर स्मोक",
    description:
      "Smoked pink guava juice shaken with lime and a rim of chilli salt.",
    descriptionHi: "स्मोक्ड गुलाबी अमरूद, नींबू और हल्के मिर्च-नमक के स्वाद वाला मॉकटेल।",
    price: 325,
    category: "drinks",
    isVeg: true,
    spiceLevel: 1,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
  {
    id: "wine-by-the-glass",
    name: "Wine by the glass, Indian and international",
    nameHi: "वाइन (प्रति गिलास)",
    description:
      "Curated red, white and sparkling wines from Indian vineyards and global cellars.",
    descriptionHi:
      "भारतीय और अंतरराष्ट्रीय वाइन की चुनिंदा किस्में, गिलास या बोतल में।",
    price: 695,
    pricePrefix: "from ",
    pricePrefixHi: "शुरुआत ",
    category: "drinks",
    isVeg: true,
    spiceLevel: 0,
    isJain: true,
    isGlutenFree: true,
    tags: [],
  },
];

export const SIGNATURE_DISH_IDS = [
  "butter-chicken",
  "dal-makhani",
  "galouti-kebab",
] as const;
