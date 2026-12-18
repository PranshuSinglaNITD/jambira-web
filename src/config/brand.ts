export interface FlavorItem {
  slug: string;
  name: string;
  tagline: string;
  accent: string;
  glow: string;
  bgGradient: string;
  badge: string;
  notes: string;
}

export const BRAND_INFO = {
  brandName: "JAMBIRA",
  companyName: "Aggarwal Soda Pvt. Ltd.",
  cin: "U56290PB2025PTC066325",
  fssai: "1212262410081",
  phone: "75279-12310",
  phoneRaw: "917527912310",
  email: "aggarwalsodapvtltd@gmail.com",
  address: "Talwandi Faridkot Road, Opp. Dhaliwal Farm, Distt. Ferozepur, Mudki (PB)",
  bottleSize: "180 ml Glass Bottle",
  nutritionPer100ml: {
    energy: "52 kcal",
    carbs: "13.0 g",
    sugar: "12.5 g",
    sodium: "10 mg",
  },
};

export const FLAVORS: FlavorItem[] = [
  {
    slug: "mint-mojito",
    name: "Mint Mojito",
    tagline: "Crisp garden mint meets icy sparkling fizz",
    accent: "#22C55E",
    glow: "rgba(34, 197, 94, 0.45)",
    bgGradient: "from-[#022C22] via-[#064E3B] to-[#021C16]",
    badge: "Bestseller",
    notes: "Cool Mint • Zesty Lime • Crushed Ice Feel",
  },
  {
    slug: "green-apple",
    name: "Green Apple",
    tagline: "Tangy orchard crunch in every chilled sip",
    accent: "#84CC16",
    glow: "rgba(132, 204, 22, 0.45)",
    bgGradient: "from-[#1A2E05] via-[#365314] to-[#0F1A04]",
    badge: "Tangy Hit",
    notes: "Crisp Apple • Tart Finish • High Fizz",
  },
  {
    slug: "pineapple",
    name: "Pineapple",
    tagline: "Golden tropical sweetness with a bold sparkle",
    accent: "#EAB308",
    glow: "rgba(234, 179, 8, 0.45)",
    bgGradient: "from-[#2E2105] via-[#713F12] to-[#1A1303]",
    badge: "Summer Classic",
    notes: "Juicy Pineapple • Sweet Citrus • Bright Aroma",
  },
  {
    slug: "strawberry",
    name: "Strawberry",
    tagline: "Ruby-red berry burst crafted for instant joy",
    accent: "#F43F5E",
    glow: "rgba(244, 63, 94, 0.45)",
    bgGradient: "from-[#3B0816] via-[#881337] to-[#1F040C]",
    badge: "Crowd Favorite",
    notes: "Ripe Berry • Smooth Sweetness • Playful Fizz",
  },
  {
    slug: "black-currant",
    name: "Black Currant",
    tagline: "Deep velvety berry punch with an electric zing",
    accent: "#A855F7",
    glow: "rgba(168, 85, 247, 0.45)",
    bgGradient: "from-[#24093B] via-[#581C87] to-[#140522]",
    badge: "Rich & Bold",
    notes: "Dark Currant • Tangy Twist • Chilled Finish",
  },
  {
    slug: "orange",
    name: "Orange",
    tagline: "Sun-kissed citrus rush made for scorching afternoons",
    accent: "#F97316",
    glow: "rgba(249, 115, 22, 0.45)",
    bgGradient: "from-[#331405] via-[#9A3412] to-[#1C0B03]",
    badge: "All-Time Classic",
    notes: "Zesty Orange • Juicy Burst • Refreshing Pop",
  },
  {
    slug: "cola",
    name: "Cola",
    tagline: "Classic dark fizz with an unmistakable nostalgic kick",
    accent: "#D97706",
    glow: "rgba(217, 119, 6, 0.45)",
    bgGradient: "from-[#1F120A] via-[#451A03] to-[#120A05]",
    badge: "Desi Swag",
    notes: "Caramel Spice • Sharp Carbonation • Chilled Bite",
  },
  {
    slug: "peach",
    name: "Peach",
    tagline: "Silky smooth orchard peach with a light sparkling lift",
    accent: "#FB7185",
    glow: "rgba(251, 113, 133, 0.45)",
    bgGradient: "from-[#381019] via-[#9F1239] to-[#1E080E]",
    badge: "Smooth Sip",
    notes: "Soft Peach • Floral Sweet • Gentle Fizz",
  },
  {
    slug: "red-soda",
    name: "Red Flavour",
    tagline: "Vibrant party-style sweet fizz with a nostalgic punch",
    accent: "#EF4444",
    glow: "rgba(239, 68, 68, 0.45)",
    bgGradient: "from-[#380808] via-[#991B1B] to-[#1C0404]",
    badge: "Street Icon",
    notes: "Sweet Berry Blend • Bold Red • Ice Cold",
  },
  {
    slug: "clear-lemon",
    name: "Clear Flavour",
    tagline: "Crystal-clear lime-lemon fizz for pure instant cooling",
    accent: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.45)",
    bgGradient: "from-[#082032] via-[#075985] to-[#04121D]",
    badge: "Zero Heaviness",
    notes: "Crisp Lemon • Ultra Clean • Maximum Fizz",
  },
];

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}