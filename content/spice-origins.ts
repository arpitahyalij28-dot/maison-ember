export interface SpiceOrigin {
  id: string;
  region: string;
  regionHi: string;
  place: string;
  placeHi: string;
  spice: string;
  spiceHi: string;
  note: string;
  noteHi: string;
  // Coordinates on a 0-360 x 0-420 India SVG viewBox
  x: number;
  y: number;
}

export const SPICE_ORIGINS: SpiceOrigin[] = [
  {
    id: "kashmir",
    region: "Kashmir",
    regionHi: "कश्मीर",
    place: "Pampore",
    placeHi: "पाम्पोर",
    spice: "Saffron and Kashmiri red chilli",
    spiceHi: "केसर और कश्मीरी लाल मिर्च",
    note: "Colour without too much heat.",
    noteHi: "तीखापन कम और गहरा सुंदर रंग।",
    x: 118,
    y: 52,
  },
  {
    id: "rajasthan",
    region: "Rajasthan",
    regionHi: "राजस्थान",
    place: "Mathania",
    placeHi: "मथानिया",
    spice: "Mathania red chilli",
    spiceHi: "मथानिया लाल मिर्च",
    note: "Mathania red chilli for our Laal Maas.",
    noteHi: "हमारे लाल मास के लिए मथानिया लाल मिर्च।",
    x: 88,
    y: 152,
  },
  {
    id: "assam",
    region: "Assam",
    regionHi: "असम",
    place: "Upper Assam",
    placeHi: "असम",
    spice: "Strong tea leaves",
    spiceHi: "कड़क चाय की पत्तियाँ",
    note: "Strong tea leaves for our masala chai.",
    noteHi: "हमारी मसाला चाय के लिए कड़क चाय पत्ती।",
    x: 295,
    y: 142,
  },
  {
    id: "odisha",
    region: "Odisha",
    regionHi: "ओडिशा",
    place: "Ganjam",
    placeHi: "गंजाम",
    spice: "Kewra water",
    spiceHi: "केवड़ा जल",
    note: "Kewra water for our biryani.",
    noteHi: "हमारी दम बिरयानी के लिए खुशबूदार केवड़ा।",
    x: 222,
    y: 225,
  },
  {
    id: "andhra",
    region: "Andhra Pradesh",
    regionHi: "आंध्र प्रदेश",
    place: "Guntur",
    placeHi: "गुंटूर",
    spice: "Guntur chilli",
    spiceHi: "गुंटूर मिर्च",
    note: "Guntur chilli for heat.",
    noteHi: "तेज़ और साफ़ तीखेपन के लिए गुंटूर मिर्च।",
    x: 162,
    y: 282,
  },
  {
    id: "karnataka",
    region: "Karnataka",
    regionHi: "कर्नाटक",
    place: "Byadgi",
    placeHi: "ब्याडगी",
    spice: "Byadgi chilli",
    spiceHi: "ब्याडगी मिर्च",
    note: "Byadgi chilli for deep red colour.",
    noteHi: "गहरे लाल रंग और सौंधी खुशबू के लिए।",
    x: 112,
    y: 300,
  },
  {
    id: "kerala",
    region: "Kerala",
    regionHi: "केरल",
    place: "Idukki and Malabar",
    placeHi: "इडुक्की और मालाबार",
    spice: "Green cardamom and black pepper",
    spiceHi: "हरी इलायची और काली मिर्च",
    note: "Whole spices picked fresh and ground daily in small batches.",
    noteHi: "ताज़ी तोड़ी हुई और हर रोज़ छोटे बैच में पिसी हुई।",
    x: 124,
    y: 368,
  },
];
