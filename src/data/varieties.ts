export type Variety = {
  name: string;
  nameEn: string;
  image: string;
  tag: string;
  season: string;
  description: string;
  accent: string;
  months: number[];
};

export const varieties: Variety[] = [
  {
    name: "愛文芒果",
    nameEn: "Irwin",
    image: "/images/mango-1.jpg",
    tag: "經典首選",
    season: "夏季盛產",
    description: "外銷等級的經典品種，果皮帶著漂亮的紅暈，果肉細緻多汁、香氣濃郁。台南玉井是最具代表性的產地。",
    accent: "#e2672b",
    months: [5, 6, 7, 8],
  },
  {
    name: "金煌芒果",
    nameEn: "Jinhwang",
    image: "/images/mango-2.jpg",
    tag: "大顆飽滿",
    season: "夏季盛產",
    description: "果形碩大、金黃色澤，纖維細少、甜度穩定，一顆經常超過一斤重，是送禮最有份量感的品種。",
    accent: "#e8b43c",
    months: [6, 7, 8],
  },
  {
    name: "玉文芒果",
    nameEn: "Yuwen",
    image: "/images/mango-3.jpg",
    tag: "香甜兼具",
    season: "夏秋之際",
    description: "愛文與金煌的混血品種，兼具兩者的香氣與甜度，外皮色澤變化豐富，是老饕私藏的口袋名單。",
    accent: "#d98a3d",
    months: [6, 7, 8, 9],
  },
  {
    name: "台農一號",
    nameEn: "Tainung No.1",
    image: "/images/mango-4.jpg",
    tag: "人氣大宗",
    season: "夏季盛產",
    description: "俗稱「黑香」，果形圓潤、香氣獨特，產量穩定、價格親民，是市場上詢問度最高的大眾品種。",
    accent: "#c9612f",
    months: [6, 7, 8],
  },
  {
    name: "四季蜜芒果",
    nameEn: "Si Ji Mi",
    image: "/images/mango-5.jpg",
    tag: "全年供應",
    season: "全年皆產",
    description: "溫室栽培、不受季節限制，果肉細膩綿密，是少數全年都能品嚐到的品種，也適合作為精緻禮盒。",
    accent: "#f0c75e",
    months: [],
  },
];
