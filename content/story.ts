export interface TimelineMilestone {
  id: string;
  phase: string;
  phaseHi: string;
  yearOrPlace: string;
  yearOrPlaceHi: string;
  text: string;
  textHi: string;
}

// SAMPLE STORY — replace with the real chef's story before launch.
export const CHEF_JOURNEY: TimelineMilestone[] = [
  {
    id: "lucknow",
    phase: "Lucknow",
    phaseHi: "लखनऊ",
    yearOrPlace: "",
    yearOrPlaceHi: "",
    text: "At nine, he was rolling rotis and watching his grandmother make galouti by hand. She never measured anything. She cooked by smell.",
    textHi: "नौ साल की उम्र में वह रोटियाँ बेलते और अपनी दादी को हाथ से गलौटी बनाते देखते थे। दादी कभी नाप-तौल कर नहीं, बल्कि खुशबू से पकाती थीं।",
  },
  {
    id: "delhi",
    phase: "Delhi",
    phaseHi: "दिल्ली",
    yearOrPlace: "",
    yearOrPlaceHi: "",
    text: "At nineteen, he joined a hotel kitchen. He spent four years next to an old tandoor ustad from Amritsar, learning how to read the fire.",
    textHi: "उन्नीस की उम्र में वह एक होटल की रसोई से जुड़े। अमृतसर के एक पुराने तंदूर उस्ताद के साथ चार साल रहकर उन्होंने आग को पढ़ना सीखा।",
  },
  {
    id: "across-india",
    phase: "Across India",
    phaseHi: "पूरे भारत की यात्रा",
    yearOrPlace: "",
    yearOrPlaceHi: "",
    text: "For five years he travelled. Rajasthan, Kashmir, Kerala, Hyderabad. He cooked in home kitchens and wrote down every recipe families shared with him.",
    textHi: "पाँच साल तक उन्होंने राजस्थान, कश्मीर, केरल और हैदराबाद की यात्रा की। घरों की रसोई में पकाया और परिवारों से मिली हर रेसिपी लिखकर रखी।",
  },
  {
    id: "maison-ember",
    phase: "Maison Ember, 2023",
    phaseHi: "मेज़ों एम्बर, 2023",
    yearOrPlace: "",
    yearOrPlaceHi: "",
    text: "He came back with a notebook full of recipes and one simple idea. Cook honest food on real fire, and treat every guest like family.",
    textHi: "वह रेसिपी से भरी डायरी और एक सरल सोच लेकर लौटे। असली आग पर ईमानदार खाना पकाना, और हर मेहमान को अपने परिवार जैसा मानना।",
  },
];

export const THREE_FIRES = [
  {
    id: "tandoor",
    name: "Tandoor",
    nameHi: "तंदूर",
    description: "Clay oven, very hot. For naan, tikka and raan.",
    descriptionHi: "मिट्टी का गरम तंदूर। नान, टिक्का और रान के लिए।",
  },
  {
    id: "angithi",
    name: "Angithi",
    nameHi: "अंगीठी",
    description: "Open charcoal grill. For kebabs with real smoke.",
    descriptionHi: "कोयले की खुली आँच। कबाब में असली धुएँदार स्वाद के लिए।",
  },
  {
    id: "dum",
    name: "Dum",
    nameHi: "दम",
    description: "Sealed handi, slow heat. For biryani and handi curries.",
    descriptionHi: "बंद हांडी और धीमी आँच। बिरयानी और हांडी करी के लिए।",
  },
] as const;

export const ATITHI_PROMISES = [
  {
    id: "water",
    text: "Water and a warm welcome, the moment you sit.",
    textHi: "बैठते ही पानी और दिल से स्वागत।",
  },
  {
    id: "spice",
    text: "We will make it less spicy, or more. Just tell us.",
    textHi: "तीखा कम या ज़्यादा करवाना हो, बस हमें बता दें।",
  },
  {
    id: "children",
    text: "Children are welcome. We have a small kids' menu.",
    textHi: "बच्चों का हमेशा स्वागत है। उनके लिए हल्का मेन्यू भी है।",
  },
  {
    id: "time",
    text: "Take your time. We will never rush you out.",
    textHi: "आराम से खाइए। यहाँ कोई जल्दी नहीं होती।",
  },
] as const;
