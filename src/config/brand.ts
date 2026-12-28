export type FlavorCategory = "Mojito" | "Masala Soda" | "Refreshers";

export interface FlavorItem {
  slug: string;
  name: string;
  category: FlavorCategory;
  tagline: string;
  accent: string;
  notes: string;
}

export interface SocialReel {
  id: string;
  title: string;
  subtitle: string;
  views: string;
  url: string;        // Direct Facebook link ("Watch on Facebook" button)
  videoSrc?: string;  // Recommended: local file e.g. "/videos/reel-1.mp4"
  embedUrl?: string;  // Optional: resolved canonical URL e.g. "https://www.facebook.com/reel/123456789/"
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

export const FLAVOR_CATEGORIES: {
  id: FlavorCategory;
  label: string;
  subtitle: string;
  accent: string;
}[] = [
  {
    id: "Mojito",
    label: "Mojito",
    subtitle: "Crisp minty & fruity mocktail-style fizz",
    accent: "#22C55E",
  },
  {
    id: "Masala Soda",
    label: "Masala Soda",
    subtitle: "Chatpata desi spice meets sharp chilled sparkle",
    accent: "#F59E0B",
  },
  {
    id: "Refreshers",
    label: "Refreshers",
    subtitle: "Fresh. Fruity. Feel Alive — pure flavour refreshment",
    accent: "#06B6D4",
  },
];

export const FLAVORS: FlavorItem[] = [
  // ================= MOJITO (9) =================
  {
    slug: "mint-mojito",
    name: "Mint Mojito",
    category: "Mojito",
    tagline: "Crisp garden mint with icy sparkling lime",
    accent: "#22C55E",
    notes: "Cool Mint • Zesty Lime • High Fizz",
  },
  {
    slug: "lemon-mojito",
    name: "Lemon Mojito",
    category: "Mojito",
    tagline: "Bright tangy lemon balanced with refreshing coolness",
    accent: "#EAB308",
    notes: "Fresh Lemon • Mint Hint • Crisp Chill",
  },
  {
    slug: "peach-mojito",
    name: "Peach Mojito",
    category: "Mojito",
    tagline: "Smooth orchard peach lifted with sparkling mint",
    accent: "#FB7185",
    notes: "Sweet Peach • Smooth Fizz • Cooling Finish",
  },
  {
    slug: "strawberry-mojito",
    name: "Strawberry Mojito",
    category: "Mojito",
    tagline: "Juicy ruby strawberry with a cool minty twist",
    accent: "#F43F5E",
    notes: "Ripe Berry • Minty Breeze • Ice Cold",
  },
  {
    slug: "green-apple-mojito",
    name: "Green Apple Mojito",
    category: "Mojito",
    tagline: "Tangy green apple crunch with sparkling zest",
    accent: "#84CC16",
    notes: "Tart Apple • Cool Mint • Crisp Sparkle",
  },
  {
    slug: "watermelon-mojito",
    name: "Watermelon Mojito",
    category: "Mojito",
    tagline: "Juicy summer watermelon paired with cool fizz",
    accent: "#EF4444",
    notes: "Sweet Melon • Refreshing Chill • Light Fizz",
  },
  {
    slug: "paan-mojito",
    name: "Paan Mojito",
    category: "Mojito",
    tagline: "Aromatic sweet paan crafted into an icy modern cooler",
    accent: "#10B981",
    notes: "Betel Leaf • Sweet Gulkand Hint • Bold Twist",
  },
  {
    slug: "pineapple-mojito",
    name: "Pineapple Mojito",
    category: "Mojito",
    tagline: "Golden tropical pineapple with sparkling mint notes",
    accent: "#FACC15",
    notes: "Juicy Pineapple • Citrus Zing • Cool Finish",
  },
  {
    slug: "mosambi-mojito",
    name: "Mosambi Mojito",
    category: "Mojito",
    tagline: "Sweet lime freshness topped with crisp carbonation",
    accent: "#A3E635",
    notes: "Sweet Lime • Light Citrus • Instant Relief",
  },

  // ================= MASALA SODA (9) =================
  {
    slug: "lemon-masala",
    name: "Lemon Masala",
    category: "Masala Soda",
    tagline: "Classic tangy nimbu soda with a chatpata spice kick",
    accent: "#EAB308",
    notes: "Zesty Lemon • Desi Masala • Sharp Fizz",
  },
  {
    slug: "orange-masala",
    name: "Orange Masala",
    category: "Masala Soda",
    tagline: "Sweet citrus orange spiced up for bold desi refreshment",
    accent: "#F97316",
    notes: "Juicy Orange • Tangy Spice • Chilled Punch",
  },
  {
    slug: "shikanji-mint-masala",
    name: "Shikanji Mint Masala",
    category: "Masala Soda",
    tagline: "Traditional street-style shikanji with fresh mint & spice",
    accent: "#22C55E",
    notes: "Classic Shikanji • Cool Mint • Chatpata Salt",
  },
  {
    slug: "pineapple-masala",
    name: "Pineapple Masala",
    category: "Masala Soda",
    tagline: "Tropical sweet pineapple with a savoury masala zing",
    accent: "#FACC15",
    notes: "Sweet Pineapple • Spiced Tang • High Fizz",
  },
  {
    slug: "cola-masala",
    name: "Cola Masala",
    category: "Masala Soda",
    tagline: "Bold dark cola elevated with signature Indian masala",
    accent: "#D97706",
    notes: "Classic Cola • Chatpata Spice • Strong Sparkle",
  },
  {
    slug: "green-apple-masala",
    name: "Green Apple Masala",
    category: "Masala Soda",
    tagline: "Tart green apple meets lip-smacking masala fizz",
    accent: "#84CC16",
    notes: "Crisp Apple • Tangy Masala • Chilled Bite",
  },
  {
    slug: "jambira-imli-masala",
    name: "Jambira Imli Masala",
    category: "Masala Soda",
    tagline: "Signature khatta-meetha tamarind soda with sparkling spice",
    accent: "#B45309",
    notes: "Tangy Imli • Signature Spice • Desi Favourite",
  },
  {
    slug: "green-mango-masala",
    name: "Green Mango Masala",
    category: "Masala Soda",
    tagline: "Kaccha aam summer nostalgia with a punchy masala finish",
    accent: "#65A30D",
    notes: "Raw Mango • Chatpata Kick • Summer Hit",
  },
  {
    slug: "mosambi-masala",
    name: "Mosambi Masala",
    category: "Masala Soda",
    tagline: "Refreshing sweet lime boosted with chatpata masala",
    accent: "#A3E635",
    notes: "Sweet Lime • Spiced Zing • Cooling Fizz",
  },

  // ================= REFRESHERS (12) =================
  {
    slug: "lemon-fresh",
    name: "Lemon Fresh",
    category: "Refreshers",
    tagline: "Pure crystal-crisp lemon refreshment for instant cooling",
    accent: "#FDE047",
    notes: "Pure Lemon • Clean Finish • Ultra Refreshing",
  },
  {
    slug: "orange-fresh",
    name: "Orange Fresh",
    category: "Refreshers",
    tagline: "Sun-kissed juicy orange burst in every chilled sip",
    accent: "#FB923C",
    notes: "Zesty Orange • Bright Citrus • Fruity Fizz",
  },
  {
    slug: "blueberry-fresh",
    name: "BlueBerry Fresh",
    category: "Refreshers",
    tagline: "Cool berry sweetness with a vibrant sparkling lift",
    accent: "#3B82F6",
    notes: "Rich Blueberry • Smooth Sweet • Icy Finish",
  },
  {
    slug: "peach-fresh",
    name: "Peach Fresh",
    category: "Refreshers",
    tagline: "Delicate velvety peach crafted for light fruit enjoyment",
    accent: "#FDA4AF",
    notes: "Soft Peach • Floral Sweet • Gentle Sparkle",
  },
  {
    slug: "green-apple-fresh",
    name: "Green Apple Fresh",
    category: "Refreshers",
    tagline: "Crisp orchard green apple with lively fruity sparkle",
    accent: "#84CC16",
    notes: "Orchard Apple • Sweet-Tart • Chilled Crisp",
  },
  {
    slug: "watermelon-fresh",
    name: "Watermelon Fresh",
    category: "Refreshers",
    tagline: "Cool red watermelon made for scorching afternoons",
    accent: "#F87171",
    notes: "Fresh Melon • Juicy Sweet • Summer Cooler",
  },
  {
    slug: "pineapple-fresh",
    name: "Pineapple Fresh",
    category: "Refreshers",
    tagline: "Bright golden pineapple with pure tropical sweetness",
    accent: "#EAB308",
    notes: "Ripe Pineapple • Sweet Tang • Golden Fizz",
  },
  {
    slug: "pink-guava-fresh",
    name: "Pink Guava Fresh",
    category: "Refreshers",
    tagline: "Luscious pink guava bursting with authentic fruity aroma",
    accent: "#EC4899",
    notes: "Pink Guava • Rich Fruit • Refreshing Sip",
  },
  {
    slug: "strawberry-fresh",
    name: "Strawberry Fresh",
    category: "Refreshers",
    tagline: "Sweet ruby strawberry crafted for effortless fun",
    accent: "#F43F5E",
    notes: "Sweet Berry • Vibrant Red • Chilled Joy",
  },
  {
    slug: "green-mango-fresh",
    name: "Green Mango Fresh",
    category: "Refreshers",
    tagline: "Tangy kaccha aam refresher packed with summer zing",
    accent: "#4ADE80",
    notes: "Raw Mango • Crisp Tang • Instant Chill",
  },
  {
    slug: "mosambi-fresh",
    name: "Mosambi Fresh",
    category: "Refreshers",
    tagline: "Light, soothing sweet lime flavour served ice cold",
    accent: "#BEF264",
    notes: "Sweet Lime • Smooth Citrus • Pure Refreshment",
  },
  {
    slug: "kala-khatta-fresh",
    name: "Kala Khatta Fresh",
    category: "Refreshers",
    tagline: "Nostalgic tangy-sweet kala khatta with a bold purple punch",
    accent: "#A855F7",
    notes: "Tangy Jamun • Sweet-Sour • Street Classic",
  },
];

export const FACEBOOK_REELS: SocialReel[] = [
  {
    id: "reel-1",
    title: "Fresh Chilled Pour",
    subtitle: "Jambira Talwandi Bhai",
    views: "193+ views",
    url: "https://www.facebook.com/share/v/1FNAJjxbU7/",
    // Uncomment once you add the MP4 to public/videos/ (recommended)
    // videoSrc: "/videos/reel-1.mp4",
    // Or paste the resolved facebook.com/reel/<id>/ URL here:
    embedUrl: "https://www.facebook.com/share/v/1FNAJjxbU7/",
  },
  {
    id: "reel-2",
    title: "Litchi Refresher Splash",
    subtitle: "Jambira Talwandi Bhai",
    views: "Watch Reel",
    url: "https://www.facebook.com/share/r/1EZKFD7WDZ/",
    // videoSrc: "/videos/reel-2.mp4",
    embedUrl: "https://www.facebook.com/share/r/1EZKFD7WDZ/",
  },
  {
    id: "reel-3",
    title: "Cool Fizzy Energy Mix",
    subtitle: "Jambira Talwandi Bhai",
    views: "289+ views",
    url: "https://www.facebook.com/share/r/1KSNCfdVar/",
    // videoSrc: "/videos/reel-3.mp4",
    embedUrl: "https://www.facebook.com/share/r/1KSNCfdVar/",
  },
];

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export interface BusinessModel {
  id: "cafe" | "cart" | "franchise";
  name: string;
  badge: string;
  tagline: string;
  image: string;
  width: number;
  height: number;
  accent: string;
  investment: string;
  secondStatLabel: string;
  secondStatValue: string;
  payback: string;
  disclaimer: string;
  highlights: string[];
  whatsappMessage: string;
}

export const BUSINESS_MODELS: BusinessModel[] = [
  {
    id: "cafe",
    name: "JAMBIRA Cafe Model",
    badge: "Flagship Compact Setup",
    tagline:
      "A modern takeaway and pick-up beverage bar built for markets, malls, colleges, and high-footfall streets.",
    image: "/images/cafe-model.jpg",
    width: 1200,
    height: 1600,
    accent: "#00A8B5",
    investment: "₹1 – 2 Lakh",
    secondStatLabel: "Daily Sales & ROI",
    secondStatValue: "High Daily Sales",
    payback: "30 Days* (1 Month)",
    disclaimer:
      "*Estimate only. Payback depends on model, sales, location, and expenses.",
    highlights: [
      "Affordable, easy-to-start compact takeaway & pick-up counter",
      "Serve all 30 chilled Mojitos, Masala Sodas, and fruity Refreshers",
      "Eye-catching aqua-teal & citrus-gold JAMBIRA branding that pulls walk-ins",
      "Rapid break-even potential with steady recurring daily footfall",
    ],
    whatsappMessage:
      "Hi Aggarwal Soda Pvt. Ltd.! I'm interested in the JAMBIRA Cafe Model (₹1–2 Lakh setup). Please share complete details.",
  },
  {
    id: "cart",
    name: "JAMBIRA Cart Model",
    badge: "Small Investment",
    tagline:
      "Start your own mobile beverage business with a vibrant, ready-to-roll JAMBIRA soda & cooler cart.",
    image: "/images/cart-model.jpg",
    width: 1200,
    height: 1600,
    accent: "#F59E0B",
    investment: "₹1.75 Lakh",
    secondStatLabel: "Daily Target",
    secondStatValue: "20 Crates / Day",
    payback: "60 Days*",
    disclaimer:
      "*Estimate based on sales of 20 crates per day. Actual results may vary.",
    highlights: [
      "Low overhead with zero heavy shop-interior buildout",
      "High visibility striped canopy & branded bottle display racks",
      "Ideal for evening markets, parks, colleges, and busy chowks",
      "Small investment with flexible placement in high-demand spots",
    ],
    whatsappMessage:
      "Hi Aggarwal Soda Pvt. Ltd.! I want details about the JAMBIRA Cart Model (₹1.75 Lakh investment).",
  },
  {
    id: "franchise",
    name: "JAMBIRA Franchise Model",
    badge: "With Pickup Vehicle",
    tagline:
      "Full-scale outlet plus a branded JAMBIRA pickup vehicle to serve retail counters and grow your territory.",
    image: "/images/franchise-pickup.jpg",
    width: 1200,
    height: 1600,
    accent: "#06B6D4",
    investment: "₹8 Lakh",
    secondStatLabel: "Daily Target",
    secondStatValue: "30 Crates / Day",
    payback: "165 Days*",
    disclaimer:
      "*Payback period is an estimate based on average sales of 30 crates per day. Actual results may vary with location, sales, and expenses.",
    highlights: [
      "Complete branded JAMBIRA flagship kiosk + branded pickup vehicle",
      "Dual revenue stream: direct walk-in counter sales + local crate distribution",
      "Built for entrepreneurs looking to scale across their city or town",
      "Direct supply and support from Aggarwal Soda Pvt. Ltd., Mudki (PB)",
    ],
    whatsappMessage:
      "Hi Aggarwal Soda Pvt. Ltd.! I want to inquire about the JAMBIRA Franchise Model with Pickup Vehicle (₹8 Lakh).",
  },
];