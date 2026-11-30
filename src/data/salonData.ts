export interface BridalPackage {
  id: string;
  title: string;
  subtitle: string;
  includes: string[];
  ctaLabel: string;
  isCustom?: boolean;
}

export interface RateItem {
  id: string;
  name: string;
  price: string;
  isSignature?: boolean;
  note?: string;
}

export interface PortfolioItem {
  id: string;
  src: string;
  category:
    | "Kandyan Bridal"
    | "Western Bridal"
    | "Engagement & Homecoming"
    | "Salon & Party Glam";
  title: string;
  finish: string;
  aspect: "tall" | "wide" | "square";
}

export interface ReviewItem {
  id: string;
  couple: string;
  context: string;
  quote: string;
  featured?: boolean;
}

export interface StudioLocation {
  id: "kandy" | "colombo";
  label: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapEmbedUrl: string;
}

export interface PrepTipItem {
  id: string;
  timeframe: string;
  title: string;
  description: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Reviews", href: "#reviews" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_PILLARS = [
  {
    number: "01",
    title: "Kandyan & Western Mastery",
    description:
      "Authentic Kandyan Osariya pleating and heirloom jewelry placement alongside effortless Western bridal silhouettes.",
  },
  {
    number: "02",
    title: "Skin-Tone Matched HD & Airbrush",
    description:
      "Luminous, humidity-resistant finishes calibrated specifically for South Asian undertones without heavy, cakey layers.",
  },
  {
    number: "03",
    title: "Luxury International Products",
    description:
      "Curated backstage kits featuring NARS, Dior Backstage, Charlotte Tilbury, and Temptu Airbrush formulations.",
  },
  {
    number: "04",
    title: "Complete Pre-Bridal & Daily Salon Care",
    description:
      "From 24K Gold and Hydra Facials to bridal nails and body polishing—designed for year-round radiance.",
  },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: "bridal-makeup-hair",
    title: "Bridal Makeup & Hair",
    subtitle: "Kandyan Osariya or Western Bridal",
    includes: [
      "Full Bridal Makeup (HD / Airbrush)",
      "Bridal Hair Styling (up-do / down-do)",
      "Saree / Dress Draping",
      "Nail Polish Application",
      "Pre-bridal consultation",
    ],
    ctaLabel: "Request Quote",
  },
  {
    id: "engagement-makeup-hair",
    title: "Engagement Makeup & Hair",
    subtitle: "Soft Radiant Ceremony Look",
    includes: [
      "Engagement Makeup",
      "Hair Styling",
      "Saree / Dress Draping",
      "Nail Polish Application",
    ],
    ctaLabel: "Request Quote",
  },
  {
    id: "homecoming-makeup-hair",
    title: "Homecoming Makeup & Hair",
    subtitle: "Sculpted Evening & Silk Glam",
    includes: [
      "Homecoming Makeup",
      "Hair Styling",
      "Saree / Dress Draping",
      "Nail Polish Application",
    ],
    ctaLabel: "Request Quote",
  },
  {
    id: "bridesmaid-makeup-hair",
    title: "Bridesmaid Makeup & Hair",
    subtitle: "Harmonized Retinue Styling",
    includes: [
      "Bridesmaid Makeup",
      "Hair Styling",
      "Saree / Dress Draping",
    ],
    ctaLabel: "Request Quote",
  },
  {
    id: "flowergirl-makeup-hair",
    title: "Flower Girl Makeup & Hair",
    subtitle: "Delicate & Age-Appropriate",
    includes: [
      "Light Makeup",
      "Simple Hair Styling",
    ],
    ctaLabel: "Request Quote",
  },
  {
    id: "custom-package",
    title: "Custom Package",
    subtitle: "Bespoke Multi-Day & Group Retainers",
    includes: [
      "Tailored services to fit your unique needs",
      "Personalized consultation to design your perfect look",
      "Flexible options for various events and preferences",
    ],
    ctaLabel: "Design Your Package",
    isCustom: true,
  },
];

export const BEAUTY_FACIAL_RATES: RateItem[] = [
  { id: "eyebrow-threading", name: "Eyebrow Threading", price: "250 LKR" },
  { id: "full-face-threading", name: "Full Face Threading", price: "500 LKR" },
  { id: "eyebrow-waxing", name: "Eyebrow Waxing", price: "700 LKR" },
  { id: "full-face-waxing", name: "Full Face Waxing", price: "1,000 LKR" },
  { id: "full-face-touch-up", name: "Full Face Touch-Up", price: "700 LKR" },
  { id: "clean-up-facial", name: "Clean-Up Facial", price: "3,000 LKR" },
  { id: "acne-facial", name: "Acne Facial", price: "4,500 LKR" },
  { id: "pearl-facial", name: "Pearl Facial", price: "5,000 LKR" },
  { id: "vitamin-c-facial", name: "Vitamin-C Facial", price: "5,000 LKR" },
  { id: "collagen-facial", name: "Collagen Facial", price: "5,000 LKR" },
  { id: "vampire-pack-facial", name: "Vampire Pack Facial", price: "5,000 LKR" },
  {
    id: "24k-gold-pack-facial",
    name: "24K Gold Pack Facial",
    price: "6,000 LKR",
    isSignature: true,
  },
  {
    id: "bridal-gold-facial",
    name: "Bridal Gold Facial",
    price: "8,000 LKR",
    isSignature: true,
  },
  {
    id: "diamond-facial",
    name: "Diamond Facial",
    price: "12,000 LKR",
    isSignature: true,
  },
  {
    id: "hydra-facial",
    name: "Hydra Facial",
    price: "15,000 LKR",
    isSignature: true,
  },
];

export const NAIL_WAXING_RATES: RateItem[] = [
  { id: "normal-pedicure", name: "Normal Pedicure", price: "3,500 LKR" },
  { id: "luxury-pedicure", name: "Luxury Pedicure", price: "6,000 LKR" },
  { id: "bridal-nails", name: "Bridal Nails", price: "8,000 LKR" },
  { id: "hand-waxing", name: "Hand Waxing", price: "3,000 LKR" },
  { id: "leg-waxing", name: "Leg Waxing", price: "4,000 LKR" },
  { id: "underarms-waxing", name: "Underarms Waxing", price: "2,000 LKR" },
  { id: "hand-leg-combo", name: "Hand & Leg Combo", price: "6,000 LKR" },
  { id: "full-body-waxing", name: "Full Body Waxing", price: "15,000 LKR" },
];

export const BODY_TREATMENT_RATES: RateItem[] = [
  {
    id: "body-polish",
    name: "Body Polish (with body pack)",
    price: "15,000 LKR",
  },
  {
    id: "back-acne-treatment",
    name: "Back Acne Treatment (with acne pack)",
    price: "6,500 LKR",
  },
  {
    id: "underarm-lightening",
    name: "Underarm Lightening Treatment",
    price: "3,500 LKR",
  },
];

export const ALL_BOOKABLE_OPTIONS = [
  {
    group: "Bridal & Wedding Packages",
    items: BRIDAL_PACKAGES.map((p) => p.title),
  },
  {
    group: "Beauty & Facial Treatments",
    items: BEAUTY_FACIAL_RATES.map((r) => `${r.name} (${r.price})`),
  },
  {
    group: "Nail & Waxing Packages",
    items: NAIL_WAXING_RATES.map((r) => `${r.name} (${r.price})`),
  },
  {
    group: "Special Body Treatments",
    items: BODY_TREATMENT_RATES.map((r) => `${r.name} (${r.price})`),
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p1",
    src: "/images/portfolio/kandyan-1.webp",
    category: "Kandyan Bridal",
    title: "Royal Poruwa Osariya • Dewy Airbrush",
    finish: "Kandyan Gold & Ivory Silk",
    aspect: "tall",
  },
  {
    id: "p2",
    src: "/images/portfolio/western-1.webp",
    category: "Western Bridal",
    title: "Ivory Lace Gown • Soft Editorial Glam",
    finish: "HD Luminous Skin",
    aspect: "square",
  },
  {
    id: "p3",
    src: "/images/portfolio/homecoming-1.webp",
    category: "Engagement & Homecoming",
    title: "Crimson Silk Homecoming • Sculpted Glow",
    finish: "Long-Wear Airbrush",
    aspect: "tall",
  },
  {
    id: "p4",
    src: "/images/portfolio/salon-facial.webp",
    category: "Salon & Party Glam",
    title: "Hydra & Bridal Gold Skin Prep",
    finish: "Pre-Bridal Radiance",
    aspect: "wide",
  },
  {
    id: "p5",
    src: "/images/portfolio/kandyan-2.webp",
    category: "Kandyan Bridal",
    title: "Classic Kandyan Jewelry & Draping",
    finish: "Traditional Nalalpata & Hawadiya",
    aspect: "square",
  },
  {
    id: "p6",
    src: "/images/portfolio/engagement-1.webp",
    category: "Engagement & Homecoming",
    title: "Champagne Saree • Soft Rose Engagement",
    finish: "Romantic Soft Glam",
    aspect: "tall",
  },
  {
    id: "p7",
    src: "/images/portfolio/salon-nails.webp",
    category: "Salon & Party Glam",
    title: "French Pearl Bridal Nails & Manicure",
    finish: "Bespoke Nail Artistry",
    aspect: "square",
  },
  {
    id: "p8",
    src: "/images/portfolio/western-2.webp",
    category: "Western Bridal",
    title: "Garden Reception Gown • Romantic Updo",
    finish: "Humidity-Proof Finish",
    aspect: "wide",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    couple: "Dilini & Kavinda",
    context: "Kandyan Poruwa Bride • Kandy",
    quote:
      "I wanted to look like myself—never masked under heavy foundation. Under the bright Poruwa lights, my skin looked like sunlit silk, and my Osariya pleats stayed crisp and effortless through a twelve-hour celebration.",
    featured: true,
  },
  {
    id: "r2",
    couple: "Natasha Perera",
    context: "Western Bridal • Shangri-La Colombo",
    quote:
      "The airbrush finish held up through outdoor sea-breeze portraits and dancing until midnight. The studio morning felt calm, unhurried, and deeply personal.",
  },
  {
    id: "r3",
    couple: "Tharushi Jayasinghe",
    context: "Homecoming & Pre-Bridal Skincare • Kandy",
    quote:
      "Three months of Hydra and Bridal Gold facials transformed my skin texture before my wedding week. My crimson homecoming drape was pinned to perfection.",
  },
  {
    id: "r4",
    couple: "Shenali Fernando",
    context: "Bridesmaid & Luxury Pedicure • Colombo",
    quote:
      "Dolly Bridals coordinated our entire bridal retinue seamlessly at 4:30 AM. Every bridesmaid looked cohesive yet distinct, and the pre-wedding nail care was pure luxury.",
  },
];

export const STUDIO_LOCATIONS: Record<"kandy" | "colombo", StudioLocation> = {
  kandy: {
    id: "kandy",
    label: "Kandy Studio",
    name: "Kandy Flagship Studio",
    address: "No. 42, Peradeniya Road, Kandy, Sri Lanka",
    phone: "+94 81 220 4580",
    hours:
      "Tue – Sun: 9:00 AM – 7:00 PM (Early bridal dressing from 4:00 AM by appointment)",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Peradeniya+Road,+Kandy,+Sri+Lanka&output=embed",
  },
  colombo: {
    id: "colombo",
    label: "Colombo Studio",
    name: "Colombo Boutique Studio",
    address: "No. 18, Flower Road, Colombo 07, Sri Lanka",
    phone: "+94 11 268 9140",
    hours:
      "Tue – Sun: 9:30 AM – 7:30 PM (Early bridal dressing from 4:00 AM by appointment)",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Flower+Road,+Colombo+07,+Sri+Lanka&output=embed",
  },
};

export const PREP_TIPS: PrepTipItem[] = [
  {
    id: "tip-1",
    timeframe: "3 Months Before",
    title: "Begin Your Skin & Draping Foundation",
    description:
      "Start monthly Hydra or Vitamin-C facials to build balanced hydration. Finalize your Kandyan Osariya or Western gown silhouette along with hair accessory and jewelry measurements.",
  },
  {
    id: "tip-2",
    timeframe: "2–3 Weeks Before",
    title: "Polish & Refine Without Surprises",
    description:
      "Schedule your Body Polish, makeup trial adjustments, and precision eyebrow shaping. Avoid introducing new harsh exfoliants or active serums during this window.",
  },
  {
    id: "tip-3",
    timeframe: "3–4 Days Before",
    title: "Lock In Your Bridal Glow",
    description:
      "Complete your Bridal Gold or Diamond Facial, full waxing, and Bridal Nails or Luxury Pedicure so your skin settles calmly with peak luminosity.",
  },
  {
    id: "tip-4",
    timeframe: "Wedding Morning",
    title: "Arrive Calm & Ready to Dress",
    description:
      "Cleanse and moisturize lightly, wear a front-buttoned silk robe (never a tight pullover t-shirt), and stay hydrated ahead of your early-morning dressing call.",
  },
];
