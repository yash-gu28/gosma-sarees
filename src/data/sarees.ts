export const STUDIO_WHATSAPP_PHONE = "919928142660";

export const BRAND_IMAGES = {
  wordmark: "/gomsa-wordmark.png",
  emblem: "/gomsa-emblem.png",
  badgeIcon: "/gomsa-machine-icon.png",
  heroEditorial: "/hero-saree-editorial.jpg",
} as const;

export type SareeCategory = "handloom" | "festive" | "heirloom";
export type CollectionFilter = "all" | SareeCategory;
export type FabricId = "banarasi" | "kanjeevaram" | "chanderi" | "tussar" | "organza" | "paithani" | "cotton";
export type OccasionId = "wedding" | "festive" | "daywear" | "evening";
export type NavCategorySlug = "all" | "new-arrivals" | "silk" | "cotton" | "bridal" | "festive" | "sale";
export type ColorFamily = "terracotta" | "espresso" | "ivory" | "ochre" | "crimson";
export type WeaveType = "Kadhua Zari Brocade" | "Korvai Temple Border" | "Handspun Selvedge" | "Tapestry Paithani" | "Dhakai & Handloom";

export interface SareeAngle {
  label: string;
  src: string;
}

export interface SareeColorOption {
  name: string;
  hex: string;
}

export interface Saree {
  id: string;
  code: string;
  name: string;
  category: SareeCategory[];
  navCollections: NavCategorySlug[];
  fabricId: FabricId;
  occasions: OccasionId[];
  colorFamily: ColorFamily;
  weaveType: WeaveType;
  popularityRank: number;
  isNewArrival?: boolean;
  discountPercent?: number;
  originalPriceNum?: number;
  originalPrice?: string;
  tag: string;
  certification: string;
  rating: number;
  reviewCount: number;
  fabric: string;
  length: string;
  priceNum: number;
  price: string;
  blouse: string;
  care: string;
  description: string;
  storyDetails: string;
  fabricCareDetails: string[];
  shippingDetails: string[];
  colorOptions: SareeColorOption[];
  image: string;
  angles: SareeAngle[];
}

export interface CartItem {
  id: string;
  qty: number;
  tailoring: boolean;
}

export interface FabricOption {
  id: FabricId;
  name: string;
  subtitle: string;
  image: string;
}

export interface OccasionOption {
  id: OccasionId;
  name: string;
  subtitle: string;
  image: string;
}

export interface PatronReview {
  id: string;
  rating: number;
  quote: string;
  patronName: string;
  city: string;
  sareeName: string;
}

export interface CommunityPhoto {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export interface CategoryPageMeta {
  slug: NavCategorySlug;
  navLabel: string;
  breadcrumb: string;
  title: string;
  subtitle: string;
}

export const ALL_SAREES_META: CategoryPageMeta = {
  slug: "all",
  navLabel: "All Sarees",
  breadcrumb: "All Sarees",
  title: "All Handloom Sarees",
  subtitle: "Explore every handwoven silk, cotton, bridal, and festive drape in the Gomsa studio.",
};

export const NAV_CATEGORIES: CategoryPageMeta[] = [
  {
    slug: "new-arrivals",
    navLabel: "New Arrivals",
    breadcrumb: "New Arrivals",
    title: "New Arrivals",
    subtitle: "Fresh off our partner pit looms — small-batch weaves added this season.",
  },
  {
    slug: "silk",
    navLabel: "Silk",
    breadcrumb: "Handloom & Silk Sarees",
    title: "Handloom & Silk Sarees",
    subtitle: "Pure Katan Banarasi, Kanjeevaram mulberry, raw Tussar, and Yeola Paithani silks.",
  },
  {
    slug: "cotton",
    navLabel: "Cotton",
    breadcrumb: "Handspun Cotton Sarees",
    title: "Handloom Cotton Sarees",
    subtitle: "Breathable Jamdani, Mangalgiri, and Chanderi silk-cotton weaves for everyday poise.",
  },
  {
    slug: "bridal",
    navLabel: "Bridal",
    breadcrumb: "Bridal & Heirloom Trousseau",
    title: "Bridal & Heirloom Sarees",
    subtitle: "Ceremonial weaves crafted with tested zari for weddings and sacred rituals.",
  },
  {
    slug: "festive",
    navLabel: "Festive",
    breadcrumb: "Festive & Puja Sarees",
    title: "Festive & Puja Drapes",
    subtitle: "Luminous organzas, zari-edged silks, and hand-painted drapes for celebrations.",
  },
  {
    slug: "sale",
    navLabel: "Sale",
    breadcrumb: "Atelier Archive & Sale",
    title: "Atelier Archive & Festive Sale",
    subtitle: "Limited-piece studio editions and archival weaves at special patron pricing.",
  },
];

export const COLLECTION_TABS: { id: CollectionFilter; label: string }[] = [
  { id: "all", label: "All Sarees" },
  { id: "handloom", label: "Handloom & Silk" },
  { id: "festive", label: "Festive Drapes" },
  { id: "heirloom", label: "Heirloom Edit" },
];

export const INITIAL_CART: CartItem[] = [];

export const INITIAL_WISHLIST: string[] = [];

export const COLOR_SWATCH_FILTERS: { id: ColorFamily; label: string; hex: string }[] = [
  { id: "terracotta", label: "Terracotta", hex: "#9E4B32" },
  { id: "ochre", label: "Antique Gold", hex: "#C8923E" },
  { id: "ivory", label: "Ivory", hex: "#ECE3CE" },
  { id: "crimson", label: "Crimson", hex: "#8B2E24" },
  { id: "espresso", label: "Espresso", hex: "#2A1E19" },
];

export const WEAVE_TYPE_FILTERS: WeaveType[] = [
  "Kadhua Zari Brocade",
  "Korvai Temple Border",
  "Handspun Selvedge",
  "Tapestry Paithani",
  "Dhakai & Handloom",
];

export const SAREES: Saree[] = [
  {
    id: "gms-101",
    code: "GMS-101",
    name: "Sindoori Katan Banarasi",
    category: ["handloom", "heirloom"],
    navCollections: ["new-arrivals", "silk", "bridal", "festive"],
    fabricId: "banarasi",
    occasions: ["wedding", "festive"],
    colorFamily: "terracotta",
    weaveType: "Kadhua Zari Brocade",
    popularityRank: 1,
    isNewArrival: true,
    tag: "Pure Silk",
    certification: "SILK MARK CERTIFIED",
    rating: 4.9,
    reviewCount: 128,
    fabric: "Pure Katan Silk · Antique Zari",
    length: "5.5 meters + 0.9m Blouse",
    priceNum: 24500,
    price: "₹24,500",
    blouse: "0.9m unstitched matching Katan silk",
    care: "Dry clean only · Store in cotton muslin",
    description:
      "Handwoven in Varanasi on a traditional pit loom, this terracotta-rust Katan silk saree features delicate kadhua floral bootis and an heirloom antique gold zari pallu.",
    storyDetails:
      "Finished with hand-knotted tassels on the pallu and accompanied by a matching unstitched Katan silk blouse piece with a fine zari border. Every piece ships with a Silk Mark authenticity tag and breathable cotton muslin storage bag.",
    fabricCareDetails: [
      "100% pure mulberry Katan warp & weft with tested antique zari",
      "Dry clean only; avoid direct perfume or steam directly over metallic zari",
      "Refold every 3 months and store wrapped in the complimentary unbleached cotton muslin bag",
    ],
    shippingDetails: [
      "Complimentary insured express shipping across India (dispatched within 2–3 business days)",
      "Add 3–5 days if opting for complimentary Fall-Pico or custom studio blouse stitching",
      "Cash on Delivery & UPI confirmation handled personally via WhatsApp Concierge",
    ],
    colorOptions: [
      { name: "Terracotta Rust & Antique Gold", hex: "#9E4B32" },
      { name: "Deep Espresso & Copper", hex: "#2A1E19" },
      { name: "Sindoori Crimson & Zari", hex: "#7A1E1E" },
    ],
    image: "/hero-saree-editorial.jpg",
    angles: [
      { label: "Full Drape", src: "/hero-saree-editorial.jpg" },
      { label: "Editorial Styling", src: "/images/occasion-wedding.jpg" },
      { label: "Border & Zari", src: "/images/fabric-kanjeevaram.jpg" },
    ],
  },
  {
    id: "gms-104",
    code: "GMS-104",
    name: "Nirmal Ivory Chanderi",
    category: ["handloom"],
    navCollections: ["new-arrivals", "silk", "cotton", "festive", "sale"],
    fabricId: "chanderi",
    occasions: ["daywear", "festive"],
    colorFamily: "ivory",
    weaveType: "Handspun Selvedge",
    popularityRank: 3,
    isNewArrival: true,
    discountPercent: 15,
    originalPriceNum: 17400,
    originalPrice: "₹17,400",
    tag: "Handspun",
    certification: "HANDLOOM MARK",
    rating: 4.9,
    reviewCount: 94,
    fabric: "Chanderi Silk-Cotton · Gold Selvedge",
    length: "5.5 meters + 0.9m Blouse",
    priceNum: 14800,
    price: "₹14,800",
    blouse: "0.9m ivory Chanderi silk-cotton",
    care: "Gentle dry clean · Steam press on low",
    description:
      "Featherlight handspun Chanderi in warm parchment ivory, framed with a fine matte-gold zari selvedge for effortless daytime gatherings and intimate ceremonies.",
    storyDetails:
      "Woven by master artisans in Chanderi, Madhya Pradesh, the sheer silk warp paired with fine combed cotton weft creates a luminous, breathable drape ideal for warm afternoon pujas and gallery evenings.",
    fabricCareDetails: [
      "Pure silk warp & handspun cotton weft with subtle gold zari selvedge",
      "Gentle dry clean recommended; steam press on low heat with a cotton press cloth",
      "Store flat in breathable cotton muslin away from direct sunlight",
    ],
    shippingDetails: [
      "Ready to ship within 48 hours with complimentary insured delivery across India",
      "Complimentary Fall-Pico finishing available upon request",
      "7-day unworn exchange guarantee via our Mumbai studio",
    ],
    colorOptions: [
      { name: "Parchment Ivory & Matte Gold", hex: "#ECE3CE" },
      { name: "Warm Sand & Terracotta", hex: "#D8CBB0" },
    ],
    image: "/images/fabric-chanderi.jpg",
    angles: [
      { label: "Full Drape", src: "/images/fabric-chanderi.jpg" },
      { label: "Selvedge Detail", src: "/images/fabric-tussar.jpg" },
      { label: "Studio View", src: "/images/fabric-organza.jpg" },
    ],
  },
  {
    id: "gms-108",
    code: "GMS-108",
    name: "Kovil Espresso Kanjeevaram",
    category: ["heirloom", "handloom"],
    navCollections: ["silk", "bridal"],
    fabricId: "kanjeevaram",
    occasions: ["wedding", "evening"],
    colorFamily: "espresso",
    weaveType: "Korvai Temple Border",
    popularityRank: 2,
    tag: "Heirloom",
    certification: "SILK MARK CERTIFIED",
    rating: 5.0,
    reviewCount: 76,
    fabric: "Mulberry Kanjeevaram · Temple Border",
    length: "5.5 meters + 1.0m Blouse",
    priceNum: 36000,
    price: "₹36,000",
    blouse: "1.0m rich espresso mulberry silk",
    care: "Dry clean only · Refold every 3 months",
    description:
      "Three-ply twisted mulberry silk in deep roasted espresso, anchored by burnt-copper temple borders and a korvai-joined pallu woven over 18 days.",
    storyDetails:
      "Interlocked using the classic three-shuttle korvai technique in Kanchipuram, this heirloom drape balances rich architectural temple motifs with a fluid, structured fall that holds crisp pleats all evening.",
    fabricCareDetails: [
      "Heavyweight 3-ply twisted Kanchipuram mulberry silk with korvai zari borders",
      "Dry clean only with a trusted silk specialist",
      "Refold along alternate creases every 3 months in the provided muslin pouch",
    ],
    shippingDetails: [
      "Insured priority courier included; live natural-light video shared before dispatch",
      "Complimentary hand-knotted tassels (kuchus) & fall-pico on request",
      "Personal studio fitting & blouse tailoring consultation via WhatsApp",
    ],
    colorOptions: [
      { name: "Roasted Espresso & Burnt Copper", hex: "#2A1E19" },
      { name: "Terracotta Rust & Gold", hex: "#9E4B32" },
    ],
    image: "/images/fabric-kanjeevaram.jpg",
    angles: [
      { label: "Full Drape", src: "/images/fabric-kanjeevaram.jpg" },
      { label: "Temple Border", src: "/hero-saree-editorial.jpg" },
      { label: "Pallu View", src: "/images/occasion-wedding.jpg" },
    ],
  },
  {
    id: "gms-112",
    code: "GMS-112",
    name: "Sona Ochre Tussar",
    category: ["handloom"],
    navCollections: ["silk", "festive", "sale"],
    fabricId: "tussar",
    occasions: ["daywear", "festive"],
    colorFamily: "ochre",
    weaveType: "Handspun Selvedge",
    popularityRank: 5,
    discountPercent: 18,
    originalPriceNum: 19800,
    originalPrice: "₹19,800",
    tag: "Hand-Painted",
    certification: "HANDLOOM MARK",
    rating: 4.8,
    reviewCount: 64,
    fabric: "Raw Bhagalpuri Tussar · Hand-Painted",
    length: "5.5 meters + 0.9m Blouse",
    priceNum: 16200,
    price: "₹16,200",
    blouse: "0.9m raw Tussar with border",
    care: "Dry clean recommended · Air in shade",
    description:
      "Textured wild Tussar silk in sun-warmed ochre, embellished with earthy terracotta botanical motifs painted freehand using natural mineral pigments.",
    storyDetails:
      "Each Sona Tussar saree carries the organic slub texture of wild Bhagalpuri silk, adorned by folk artists over five days with fine brushwork along the pallu and border.",
    fabricCareDetails: [
      "100% wild Bhagalpuri ghicha & kosa Tussar silk with natural pigment artwork",
      "Dry clean recommended; iron inside-out on medium heat without direct steam",
      "Air in indirect shade after wear before folding into cotton muslin",
    ],
    shippingDetails: [
      "Dispatched in 2 business days in breathable muslin & archival box",
      "Complimentary fall-pico & custom blouse tailoring option",
      "Live WhatsApp preview available before shipping",
    ],
    colorOptions: [
      { name: "Sun-Warmed Ochre & Terracotta", hex: "#C8923E" },
      { name: "Warm Parchment & Rust", hex: "#ECE3CE" },
    ],
    image: "/images/fabric-tussar.jpg",
    angles: [
      { label: "Full Drape", src: "/images/fabric-tussar.jpg" },
      { label: "Motif Close-up", src: "/images/occasion-festive.jpg" },
      { label: "Drape Fall", src: "/images/fabric-chanderi.jpg" },
    ],
  },
  {
    id: "gms-115",
    code: "GMS-115",
    name: "Gulab Terracotta Organza",
    category: ["festive"],
    navCollections: ["new-arrivals", "silk", "festive", "sale"],
    fabricId: "organza",
    occasions: ["evening", "festive"],
    colorFamily: "terracotta",
    weaveType: "Kadhua Zari Brocade",
    popularityRank: 4,
    isNewArrival: true,
    discountPercent: 12,
    originalPriceNum: 24500,
    originalPrice: "₹24,500",
    tag: "Zardozi Edit",
    certification: "STUDIO HAND-EMBROIDERED",
    rating: 4.9,
    reviewCount: 82,
    fabric: "Pure Silk Organza · Zardozi Floral",
    length: "5.5 meters + 0.9m Blouse",
    priceNum: 21500,
    price: "₹21,500",
    blouse: "0.9m raw silk matching blouse",
    care: "Dry clean only · Hang on padded hanger",
    description:
      "Translucent blush-terracotta silk organza edged with hand-worked dabka and zardozi scallops—crafted for sunlit wedding afternoons and evening receptions.",
    storyDetails:
      "Hand-embroidered on an adda frame at our atelier using antique metallic dabka, resham thread, and pearl-cut beads, paired with an opaque raw silk blouse piece.",
    fabricCareDetails: [
      "100% pure mulberry silk organza with hand-embroidered zardozi border",
      "Spot or dry clean only; never wring or iron directly over embroidery",
      "Hang on a cushioned hanger or store flat with tissue paper between folds",
    ],
    shippingDetails: [
      "Ships in 3–4 business days with insured express delivery",
      "Optional bespoke blouse embroidery matching the scalloped border",
      "Verified availability & sizing assistance via WhatsApp Concierge",
    ],
    colorOptions: [
      { name: "Blush Terracotta & Gold", hex: "#B96A52" },
      { name: "Soft Rose Parchment", hex: "#E6C7BA" },
    ],
    image: "/images/fabric-organza.jpg",
    angles: [
      { label: "Full Drape", src: "/images/fabric-organza.jpg" },
      { label: "Zardozi Edge", src: "/hero-saree-editorial.jpg" },
      { label: "Sheer Weave", src: "/images/fabric-chanderi.jpg" },
    ],
  },
  {
    id: "gms-119",
    code: "GMS-119",
    name: "Rajwada Crimson Paithani",
    category: ["festive", "heirloom"],
    navCollections: ["silk", "bridal", "festive"],
    fabricId: "paithani",
    occasions: ["wedding", "evening"],
    colorFamily: "crimson",
    weaveType: "Tapestry Paithani",
    popularityRank: 6,
    tag: "Collector's",
    certification: "SILK MARK CERTIFIED",
    rating: 5.0,
    reviewCount: 51,
    fabric: "Yeola Paithani Silk · Peacock Pallu",
    length: "5.5 meters + 1.0m Blouse",
    priceNum: 42000,
    price: "₹42,000",
    blouse: "1.0m handloom Paithani silk",
    care: "Dry clean only · Store in muslin",
    description:
      "A collector's Yeola Paithani in deep rust-crimson, featuring tapestry-woven mor-bangadi peacock motifs in pure tested zari along the ceremonial pallu.",
    storyDetails:
      "Handwoven in Yeola, Maharashtra without mechanical jacquards—each peacock inside a bangle motif is inlaid needle-by-needle by master weavers over four weeks, creating identical beauty on both sides of the fabric.",
    fabricCareDetails: [
      "Pure Bangalore mulberry silk with hand-inlaid tapestry zari pallu",
      "Dry clean only; store wrapped in unbleached muslin with silica packet",
      "Avoid snagging jewelry against the open-weave tapestry motifs",
    ],
    shippingDetails: [
      "Complimentary armored/insured courier delivery across India & worldwide",
      "Includes private WhatsApp video walkthrough with our curator before dispatch",
      "Complimentary traditional fall-pico and heirloom blouse tailoring guidance",
    ],
    colorOptions: [
      { name: "Rust Crimson & Peacock Gold", hex: "#8B2E24" },
      { name: "Terracotta Deep & Zari", hex: "#9E4B32" },
    ],
    image: "/images/occasion-wedding.jpg",
    angles: [
      { label: "Full Drape", src: "/images/occasion-wedding.jpg" },
      { label: "Peacock Pallu", src: "/hero-saree-editorial.jpg" },
      { label: "Zari Border", src: "/images/fabric-kanjeevaram.jpg" },
    ],
  },
  {
    id: "gms-122",
    code: "GMS-122",
    name: "Dhakai Jamdani Ivory Cotton",
    category: ["handloom"],
    navCollections: ["new-arrivals", "cotton", "festive"],
    fabricId: "cotton",
    occasions: ["daywear", "festive"],
    colorFamily: "ivory",
    weaveType: "Dhakai & Handloom",
    popularityRank: 7,
    isNewArrival: true,
    tag: "Pure Cotton",
    certification: "HANDLOOM MARK",
    rating: 4.9,
    reviewCount: 43,
    fabric: "100-Count Handloom Cotton · Jamdani",
    length: "5.5 meters + 0.9m Blouse",
    priceNum: 11800,
    price: "₹11,800",
    blouse: "0.9m matching handloom cotton",
    care: "Gentle hand wash · Dry in shade",
    description:
      "Crisp 100-count muslin cotton woven with discontinuous terracotta and antique-gold Jamdani floral motifs for airy summer ceremonies.",
    storyDetails:
      "Woven by Phulia artisan families over 12 days, each motif is inserted individually by hand using supplementary weft threads, producing a weightless drape with delicate architectural border geometry.",
    fabricCareDetails: [
      "100% unbleached high-count handspun cotton with cotton & zari extra-weft motifs",
      "Gentle cold hand wash with mild soap or dry clean; dry flat in shade",
      "Light cotton starch optional; steam press while slightly damp",
    ],
    shippingDetails: [
      "Ready to ship within 24–48 hours with complimentary insured shipping",
      "Complimentary fall-pico & custom cotton blouse stitching available",
      "COD & WhatsApp styling guidance included",
    ],
    colorOptions: [
      { name: "Ivory Muslin & Terracotta", hex: "#ECE3CE" },
      { name: "Sandstone & Zari", hex: "#D8CBB0" },
    ],
    image: "/images/cotton-jamdani.jpg",
    angles: [
      { label: "Full Drape", src: "/images/cotton-jamdani.jpg" },
      { label: "Jamdani Border", src: "/images/fabric-chanderi.jpg" },
      { label: "Daytime Look", src: "/images/fabric-tussar.jpg" },
    ],
  },
  {
    id: "gms-125",
    code: "GMS-125",
    name: "Mangalgiri Terracotta Cotton",
    category: ["handloom"],
    navCollections: ["cotton", "sale"],
    fabricId: "cotton",
    occasions: ["daywear", "festive"],
    colorFamily: "terracotta",
    weaveType: "Dhakai & Handloom",
    popularityRank: 8,
    discountPercent: 20,
    originalPriceNum: 10500,
    originalPrice: "₹10,500",
    tag: "20% OFF",
    certification: "HANDLOOM MARK",
    rating: 4.8,
    reviewCount: 58,
    fabric: "Pure Mangalgiri Cotton · Nizam Border",
    length: "5.5 meters + 0.9m Blouse",
    priceNum: 8400,
    price: "₹8,400",
    blouse: "0.9m terracotta Mangalgiri cotton",
    care: "Gentle cold wash · Dry in shade",
    description:
      "Earthy rust-terracotta pure handloom Mangalgiri cotton bordered by a crisp Nizam gold zari edge—effortless from morning meetings to evening gatherings.",
    storyDetails:
      "Dyed in small vats in Andhra Pradesh and finished on traditional pit looms, the tightly woven 80s-count cotton softens gracefully with every wear while holding sharp pleats.",
    fabricCareDetails: [
      "100% pure combed Mangalgiri pit-loom cotton with gold zari Nizam border",
      "First wash dry clean recommended, followed by gentle cold hand wash",
      "Dry in shade to preserve natural terracotta pigment richness",
    ],
    shippingDetails: [
      "Dispatched within 48 hours with insured delivery across India",
      "Complimentary fall-pico finishing before dispatch",
      "WhatsApp video view available on request",
    ],
    colorOptions: [
      { name: "Terracotta Rust & Nizam Gold", hex: "#9E4B32" },
      { name: "Deep Espresso Cotton", hex: "#2A1E19" },
    ],
    image: "/images/cotton-mangalgiri.jpg",
    angles: [
      { label: "Full Drape", src: "/images/cotton-mangalgiri.jpg" },
      { label: "Nizam Border", src: "/hero-saree-editorial.jpg" },
      { label: "Weave Close-up", src: "/images/fabric-tussar.jpg" },
    ],
  },
];

export const FABRIC_OPTIONS: FabricOption[] = [
  {
    id: "banarasi",
    name: "Banarasi",
    subtitle: "Katan & Zari",
    image: "/hero-saree-editorial.jpg",
  },
  {
    id: "kanjeevaram",
    name: "Kanjeevaram",
    subtitle: "Mulberry Silk",
    image: "/images/fabric-kanjeevaram.jpg",
  },
  {
    id: "chanderi",
    name: "Chanderi",
    subtitle: "Silk-Cotton",
    image: "/images/fabric-chanderi.jpg",
  },
  {
    id: "tussar",
    name: "Tussar",
    subtitle: "Raw Bhagalpuri",
    image: "/images/fabric-tussar.jpg",
  },
  {
    id: "organza",
    name: "Organza",
    subtitle: "Zardozi Floral",
    image: "/images/fabric-organza.jpg",
  },
  {
    id: "cotton",
    name: "Cotton",
    subtitle: "Jamdani & Loom",
    image: "/images/cotton-jamdani.jpg",
  },
];

export const OCCASION_OPTIONS: OccasionOption[] = [
  {
    id: "wedding",
    name: "Wedding",
    subtitle: "Bridal & Trousseau",
    image: "/images/occasion-wedding.jpg",
  },
  {
    id: "festive",
    name: "Festive",
    subtitle: "Puja & Celebrations",
    image: "/images/occasion-festive.jpg",
  },
  {
    id: "daywear",
    name: "Daywear",
    subtitle: "Graceful Daytime Poise",
    image: "/images/fabric-chanderi.jpg",
  },
  {
    id: "evening",
    name: "Evening",
    subtitle: "Sangeet & Receptions",
    image: "/images/fabric-organza.jpg",
  },
];

export const PATRON_REVIEWS: PatronReview[] = [
  {
    id: "rev-1",
    rating: 5,
    quote:
      "The Kovil Espresso Kanjeevaram arrived in a breathable muslin storage bag. The zari sheen is regal and the drape felt effortless through my sister's entire wedding.",
    patronName: "Meera Krishnan",
    city: "Chennai",
    sareeName: "Kovil Espresso Kanjeevaram",
  },
  {
    id: "rev-2",
    rating: 5,
    quote:
      "Ordered the Nirmal Ivory Chanderi for Diwali puja. The studio shared a natural-light video on WhatsApp first, and the custom fall-pico finishing was immaculate.",
    patronName: "Ananya Deshmukh",
    city: "Pune",
    sareeName: "Nirmal Ivory Chanderi",
  },
  {
    id: "rev-3",
    rating: 5,
    quote:
      "I wear their Dhakai Jamdani and Sona Tussar drapes to galleries and daytime events. Crisp, breathable, and genuinely handwoven—nothing like mass-produced prints.",
    patronName: "Rhea Chatterjee",
    city: "Kolkata",
    sareeName: "Dhakai Jamdani Ivory Cotton",
  },
  {
    id: "rev-4",
    rating: 5,
    quote:
      "The Sindoori Katan Banarasi was everything I dreamed of for my sangeet. Their tailoring team matched my heirloom blouse measurements down to the half-inch.",
    patronName: "Kavya Nair",
    city: "Bengaluru",
    sareeName: "Sindoori Katan Banarasi",
  },
  {
    id: "rev-5",
    rating: 5,
    quote:
      "Buying a Paithani online used to feel daunting, but Gomsa's WhatsApp video session showed every mor-bangadi motif up close before dispatch.",
    patronName: "Siddhi Kulkarni",
    city: "Mumbai",
    sareeName: "Rajwada Crimson Paithani",
  },
  {
    id: "rev-6",
    rating: 5,
    quote:
      "Gulab Terracotta Organza floats like a dream. Lightweight enough for an outdoor reception, yet the dabka border gives it unmistakable festive presence.",
    patronName: "Nandini Rao",
    city: "Hyderabad",
    sareeName: "Gulab Terracotta Organza",
  },
];

export const COMMUNITY_GALLERY: CommunityPhoto[] = [
  {
    id: "cg-1",
    image: "/hero-saree-editorial.jpg",
    alt: "Patron draped in Sindoori Katan Banarasi",
    caption: "Sindoori Katan Banarasi",
  },
  {
    id: "cg-2",
    image: "/images/cotton-jamdani.jpg",
    alt: "Patron styled in Dhakai Jamdani Ivory Cotton",
    caption: "Dhakai Jamdani Cotton",
  },
  {
    id: "cg-3",
    image: "/images/occasion-festive.jpg",
    alt: "Festive evening celebration in Gomsa Tussar silk",
    caption: "Festive Diya Evening",
  },
  {
    id: "cg-4",
    image: "/images/fabric-kanjeevaram.jpg",
    alt: "Kovil Espresso Kanjeevaram temple border drape",
    caption: "Kovil Kanjeevaram",
  },
  {
    id: "cg-5",
    image: "/images/fabric-organza.jpg",
    alt: "Gulab Terracotta Organza evening look",
    caption: "Gulab Silk Organza",
  },
  {
    id: "cg-6",
    image: "/images/cotton-mangalgiri.jpg",
    alt: "Mangalgiri Terracotta Cotton drape",
    caption: "Mangalgiri Cotton",
  },
];

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = String(phone).replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return "₹" + Number(amount).toLocaleString("en-IN");
}
