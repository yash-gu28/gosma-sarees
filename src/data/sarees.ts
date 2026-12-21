export const STUDIO_WHATSAPP_PHONE = "919928142660";
export const STUDIO_INSTAGRAM_URL =
  "https://www.instagram.com/gomsa.sarees?bqrl=aXJwNXcxemJldG40&utm_source=qr";
export const STUDIO_INSTAGRAM_HANDLE = "@gomsa.sarees";

export const BRAND_IMAGES = {
  wordmark: "/gomsa-wordmark.png",
  emblem: "/gomsa-emblem.png",
  badgeIcon: "/gomsa-machine-icon.png",
  heroEditorial: "/hero-saree-editorial.jpg",
  nanaStory: "/nana-gomsa-story.webp",
} as const;

export const SAREE_MATERIAL = "Diamond Chiffon";

export type CollectionSlug = "og-collection" | "rangreza" | "party-edit" | "lehariya-season";
export type NavCategorySlug = "all" | CollectionSlug;

export type BlouseMaterial =
  | "Brocade"
  | "Pure Crepe"
  | "Swiss Cotton"
  | "Pure Silk"
  | "Modale Silk"
  | "Georgette 40gsm"
  | "Cotton";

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
  serialNo: number;
  name: string;
  collectionSlug: CollectionSlug;
  collectionLabel: string;
  sareeColor: string;
  sareeMaterial: string;
  blouseMaterial: BlouseMaterial;
  workDescription: string;
  length: string;
  priceNum: number;
  price: string;
  blouse: string;
  care: string;
  description: string;
  fabricCareDetails: string[];
  shippingDetails: string[];
  swatchHexes: string[];
  colorOptions: SareeColorOption[];
  image: string;
  angles: SareeAngle[];
  displayOrder: number;
}

export interface CartItem {
  id: string;
  qty: number;
  tailoring: boolean;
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
  title: "All Diamond Chiffon Sarees",
  subtitle:
    "Explore all 41 Diamond Chiffon sarees across The OG Collection, Rangreza, Party Edit, and Lehariya Season.",
};

export const NAV_CATEGORIES: CategoryPageMeta[] = [
  {
    slug: "all",
    navLabel: "All Sarees",
    breadcrumb: "All Sarees",
    title: "All Diamond Chiffon Sarees",
    subtitle:
      "Explore every Diamond Chiffon drape across The OG Collection, Rangreza, Party Edit, and Lehariya Season.",
  },
  {
    slug: "og-collection",
    navLabel: "The OG Collection",
    breadcrumb: "The OG Collection",
    title: "The OG Collection — 1st",
    subtitle:
      "Signature Diamond Chiffon sarees paired with Brocade and Pure Crepe blouses, finished with zardozi, sequence, kerdana, and moti work.",
  },
  {
    slug: "rangreza",
    navLabel: "Rangreza",
    breadcrumb: "Rangreza",
    title: "2nd Collection — Rangreza",
    subtitle:
      "Expressive dual and multi-tone Diamond Chiffon drapes with Swiss Cotton, Pure Silk, and Modale Silk blouses.",
  },
  {
    slug: "party-edit",
    navLabel: "Party Edit",
    breadcrumb: "Party Edit",
    title: "3rd Collection — Party Edit",
    subtitle:
      "Statement Diamond Chiffon sarees with 40gsm Georgette blouses and hand-crafted motif embroidery.",
  },
  {
    slug: "lehariya-season",
    navLabel: "Lehariya Season",
    breadcrumb: "Lehariya Season",
    title: "Lehariya Season",
    subtitle:
      "Breezy Diamond Chiffon Lehariya drapes paired with Modale Silk, Cotton, Swiss Cotton, and Pure Crepe blouses.",
  },
];

export const BLOUSE_MATERIALS: BlouseMaterial[] = [
  "Brocade",
  "Pure Crepe",
  "Swiss Cotton",
  "Pure Silk",
  "Modale Silk",
  "Georgette 40gsm",
  "Cotton",
];

export const INITIAL_CART: CartItem[] = [];
export const INITIAL_WISHLIST: string[] = [];

export function formatINR(amount: number): string {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = String(phone).replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

const SEARCH_SYNONYMS: Record<string, string[]> = {
  sequin: ["sequence"],
  sequins: ["sequence"],
  sitara: ["sequence"],
  sequence: ["sequin", "sequins"],
  kardana: ["kerdana"],
  katdana: ["kerdana"],
  cutdana: ["kerdana"],
  kerdana: ["kardana", "katdana", "cutdana"],
  pearl: ["moti"],
  pearls: ["moti"],
  moti: ["pearl", "pearls"],
  modal: ["modale"],
  modale: ["modal"],
  leheria: ["lehariya"],
  lahariya: ["lehariya"],
  lehariya: ["leheria", "lahariya"],
  zari: ["jari"],
  jari: ["zari"],
  chiffon: ["diamond chiffon"],
  georgette: ["georgette 40gsm"],
  crepe: ["pure crepe"],
  brocade: ["brocade"],
  cotton: ["swiss cotton", "cotton"],
  silk: ["pure silk", "modale silk"],
  chaandni: ["chandni"],
  chandni: ["chaandni"],
  raatrani: ["ratrani", "raat rani"],
  gulmohar: ["gul mohar"],
  titli: ["titliii"],
  titliii: ["titli"],
  crimson: ["red"],
  maroon: ["wine"],
  burgundy: ["wine"],
  teal: ["peacock", "sea green"],
  cyan: ["turquoise"],
  aqua: ["turquoise", "firoza"],
  beige: ["cream", "ivory"],
  ivory: ["white", "beige"],
};

function expandTokenVariants(token: string): string[] {
  const variants = new Set<string>([token]);
  const mapped = SEARCH_SYNONYMS[token];
  if (mapped) {
    mapped.forEach((v) => variants.add(v));
  }
  return Array.from(variants);
}

export function searchSarees(sarees: Saree[], rawQuery: string): Saree[] {
  const normalized = rawQuery.trim().toLowerCase().replace(/[,₹]/g, "");
  if (!normalized) return sarees;

  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return sarees;

  const scored: { saree: Saree; score: number }[] = [];

  for (const saree of sarees) {
    const nameLower = saree.name.toLowerCase();
    const codeLower = saree.code.toLowerCase();
    const colorLower = saree.sareeColor.toLowerCase();
    const blouseLower = saree.blouseMaterial.toLowerCase();
    const workLower = saree.workDescription.toLowerCase();
    const collectionLower = saree.collectionLabel.toLowerCase();
    const descLower = saree.description.toLowerCase();
    const priceDigits = String(saree.priceNum);

    const fullHaystack = `${nameLower} ${codeLower} ${collectionLower} ${colorLower} ${blouseLower} ${workLower} ${saree.sareeMaterial.toLowerCase()} ${descLower} ${priceDigits}`;

    let allTokensMatch = true;
    let score = 0;

    for (const token of tokens) {
      const variants = expandTokenVariants(token);
      let tokenMatched = false;

      for (const variant of variants) {
        if (fullHaystack.includes(variant)) {
          tokenMatched = true;
          if (nameLower === variant || codeLower === variant) score += 100;
          else if (nameLower.startsWith(variant) || codeLower.startsWith(variant)) score += 60;
          else if (nameLower.includes(variant)) score += 45;
          else if (colorLower.includes(variant)) score += 30;
          else if (workLower.includes(variant)) score += 25;
          else if (blouseLower.includes(variant)) score += 20;
          else if (collectionLower.includes(variant)) score += 15;
          else if (priceDigits.includes(variant)) score += 15;
          else score += 5;
        }
      }

      if (!tokenMatched) {
        allTokensMatch = false;
        break;
      }
    }

    if (allTokensMatch) {
      if (nameLower.includes(normalized)) score += 50;
      scored.push({ saree, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.saree.displayOrder - b.saree.displayOrder);
  return scored.map((entry) => entry.saree);
}

interface RawSareeSeed {
  id: string;
  code: string;
  serialNo: number;
  name: string;
  collectionSlug: CollectionSlug;
  collectionLabel: string;
  sareeColor: string;
  blouseMaterial: BlouseMaterial;
  workDescription: string;
  description?: string;
  priceNum: number;
  swatchHexes: string[];
  displayOrder: number;
  image?: string;
  angles?: SareeAngle[];
}

function createSaree(seed: RawSareeSeed): Saree {
  const workClause = seed.workDescription
    ? ` adorned with ${seed.workDescription}`
    : "";
  const description =
    seed.description ??
    (seed.collectionSlug === "lehariya-season"
      ? `Jaipur's signature Lehariya wave pattern in ${seed.sareeColor} on breezy ${SAREE_MATERIAL}, paired with unstitched ${seed.blouseMaterial} blouse material — made for sunlit celebrations and timeless grace.`
      : `${SAREE_MATERIAL} saree in ${seed.sareeColor}${workClause}, paired with unstitched ${seed.blouseMaterial} blouse material.`);

  return {
    id: seed.id,
    code: seed.code,
    serialNo: seed.serialNo,
    name: seed.name,
    collectionSlug: seed.collectionSlug,
    collectionLabel: seed.collectionLabel,
    sareeColor: seed.sareeColor,
    sareeMaterial: SAREE_MATERIAL,
    blouseMaterial: seed.blouseMaterial,
    workDescription: seed.workDescription,
    length: "5.5 meters + Blouse Piece",
    priceNum: seed.priceNum,
    price: formatINR(seed.priceNum),
    blouse: `${seed.blouseMaterial} (unstitched material)`,
    care: "Dry clean only · Store in cotton muslin",
    description,
    fabricCareDetails: [
      `Saree Material: ${SAREE_MATERIAL}`,
      `Blouse Material: ${seed.blouseMaterial}`,
      seed.workDescription
        ? `Handwork & Detailing: ${seed.workDescription}`
        : "Signature plain/dyed Diamond Chiffon drape finish",
      "Dry clean only; avoid ironing directly over handwork, beads, or sequence",
    ],
    shippingDetails: [
      "Shipping included Pan India — no extra delivery charges",
      "Listed price covers saree & unstitched blouse material + Pan-India shipping (no stitching or fall-pico included)",
      "With stitching or fall-pico finishing: get in touch on WhatsApp — additional charges apply",
      "Made and finished to order; dispatch timeline & prepaid payment confirmed via WhatsApp Concierge",
    ],
    swatchHexes: seed.swatchHexes,
    colorOptions: [{ name: seed.sareeColor, hex: seed.swatchHexes[0] }],
    image: seed.image ?? "",
    angles:
      seed.angles && seed.angles.length > 0
        ? seed.angles
        : [{ label: "Studio Preview", src: seed.image ?? "" }],
    displayOrder: seed.displayOrder,
  };
}

const RAW_SAREES: RawSareeSeed[] = [
  // ==========================================================
  // The OG Collection - 1st (10 Sarees)
  // ==========================================================
  {
    id: "og-1",
    code: "OG-01",
    serialNo: 1,
    name: "Gulabi Nagri",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Powder Pink",
    blouseMaterial: "Brocade",
    workDescription: "sequence, kerdana, threads jaal",
    description:
      "Inspired by the city we call home, where every shade of pink tells a story. Soft powder pink Diamond Chiffon handcrafted with sequence, kerdana, and thread jaal for timeless grace and modern elegance.",
    priceNum: 21500,
    swatchHexes: ["#F2C6CE"],
    image: "/images/collection-1/2S0A9528.webp",
    angles: [
      { label: "Full Drape", src: "/images/collection-1/2S0A9528.webp" },
      { label: "Embroidery Detail", src: "/images/collection-1/2S0A9551.webp" },
    ],
    displayOrder: 1,
  },
  {
    id: "og-2",
    code: "OG-02",
    serialNo: 2,
    name: "Rani Sa",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Rani",
    blouseMaterial: "Brocade",
    workDescription: "Zardozi, sequence, zari jaali",
    description:
      "From soft blush to rich rani, crafted in Jaipur with love and legacy — a regal rani Diamond Chiffon drape adorned with zardozi, sequence, and zari jaali, woven slowly and made just for you.",
    priceNum: 23500,
    swatchHexes: ["#C21E56"],
    image: "/images/collection-1/2S0A9423.webp",
    angles: [
      { label: "Full Drape", src: "/images/collection-1/2S0A9423.webp" },
      { label: "Zari Jaali Detail", src: "/images/collection-1/2S0A9433.webp" },
    ],
    displayOrder: 2,
  },
  {
    id: "og-3",
    code: "OG-03",
    serialNo: 3,
    name: "Gulnaar",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Shades of Pink",
    blouseMaterial: "Pure Crepe",
    workDescription: "Sequence",
    description:
      "Shades of pink blooming across fluid Diamond Chiffon with luminous sequence work — tailored in Jaipur to reflect effortless grace and modern elegance.",
    priceNum: 19500,
    swatchHexes: ["#E47B9A", "#F4BAC9"],
    image: "/images/collection-1/2S0A9412.webp",
    angles: [
      { label: "Full Drape", src: "/images/collection-1/2S0A9412.webp" },
      { label: "Portrait View", src: "/images/collection-1/2S0A9403.webp" },
    ],
    displayOrder: 3,
  },
  {
    id: "og-4",
    code: "OG-04",
    serialNo: 4,
    name: "Surya Nagri",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Electric Blue",
    blouseMaterial: "Brocade",
    workDescription: "Jari, Sequence, kerdana",
    description:
      "An ode to the Blue City, where every hue holds a story — radiant electric blue Diamond Chiffon illuminated with jari, sequence, and kerdana motifs, handcrafted and made to order.",
    priceNum: 24500,
    swatchHexes: ["#1E5AF0"],
    image: "/images/collection-1/2S0A9572.webp",
    angles: [
      { label: "Full Drape", src: "/images/collection-1/2S0A9572.webp" },
      { label: "Portrait View", src: "/images/collection-1/2S0A9565.webp" },
      { label: "Border & Motifs", src: "/images/collection-1/2S0A9570.webp" },
      { label: "Editorial Trio", src: "/images/collection-1/2S0A9595.webp" },
    ],
    displayOrder: 4,
  },
  {
    id: "og-5",
    code: "OG-05",
    serialNo: 5,
    name: "Neerja",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Powder Blue",
    blouseMaterial: "Brocade",
    workDescription: "Sequence, Moti",
    description:
      "From the richness of sapphire to the calm of the sky — delicate powder blue motifs with sequence and moti work on airy Diamond Chiffon, woven slowly just for you.",
    priceNum: 18500,
    swatchHexes: ["#B0D0E8"],
    image: "/images/collection-1/2S0A9483.webp",
    angles: [
      { label: "Full Drape", src: "/images/collection-1/2S0A9483.webp" },
      { label: "Motif Close-up", src: "/images/collection-1/2S0A9474.webp" },
      { label: "Editorial Trio", src: "/images/collection-1/2S0A9603.webp" },
    ],
    displayOrder: 5,
  },
  {
    id: "og-6",
    code: "OG-06",
    serialNo: 6,
    name: "Mayuri",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Peacock Shade",
    blouseMaterial: "Pure Crepe",
    workDescription: "Sequence",
    description:
      "An ode to the Blue City — shaded peacock tones flowing across Diamond Chiffon with fine sequence detailing, crafted to reflect timeless grace and modern elegance.",
    priceNum: 19500,
    swatchHexes: ["#146B78", "#1E4B8A"],
    image: "/images/collection-1/2S0A9594.webp",
    angles: [
      { label: "Portrait View", src: "/images/collection-1/2S0A9594.webp" },
      { label: "Sequence Detail", src: "/images/collection-1/2S0A9587.webp" },
      { label: "Full Drape Look", src: "/images/collection-1/2S0A9595.webp" },
    ],
    displayOrder: 6,
  },
  {
    id: "og-7",
    code: "OG-07",
    serialNo: 7,
    name: "Meher",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Butter Yellow",
    blouseMaterial: "Brocade",
    workDescription: "moti work & sequence",
    description:
      "Sunlit butter yellow Diamond Chiffon dotted with hand-placed moti work and sequence — because true beauty lies in the details, made slowly for radiant daytime moments.",
    priceNum: 16500,
    swatchHexes: ["#F4DC82"],
    image: "/images/collection-1/2S0A8885.webp",
    angles: [
      { label: "Full Drape", src: "/images/collection-1/2S0A8885.webp" },
      { label: "Portrait View", src: "/images/collection-1/2S0A8889.webp" },
      { label: "Duo Lookbook", src: "/images/collection-1/2S0A8919.webp" },
      { label: "Close-up Duo", src: "/images/collection-1/2S0A8930.webp" },
    ],
    displayOrder: 7,
  },
  {
    id: "og-8",
    code: "OG-08",
    serialNo: 8,
    name: "Meher",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Sea Green",
    blouseMaterial: "Brocade",
    workDescription: "moti work & sequence",
    description:
      "Breezy sea green Diamond Chiffon finished with delicate moti work and sequence — light, luminous, and crafted for understated elegance.",
    priceNum: 16500,
    swatchHexes: ["#6BB7A0"],
    image: "/images/collection-1/2S0A9004.webp",
    angles: [
      { label: "Portrait View", src: "/images/collection-1/2S0A9004.webp" },
      { label: "Duo Lookbook", src: "/images/collection-1/2S0A8919.webp" },
      { label: "Close-up Duo", src: "/images/collection-1/2S0A8930.webp" },
    ],
    displayOrder: 8,
  },
  {
    id: "og-9",
    code: "OG-09",
    serialNo: 9,
    name: "Roohani",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "Red",
    blouseMaterial: "Brocade",
    workDescription: "sequence & kerdana threads",
    description:
      "A timeless red drape, handcrafted with sequins and kerdana thread work along a delicate border. Each shimmer whispers of love, celebration, and grace — made for moments that mean a little more.",
    priceNum: 18000,
    swatchHexes: ["#B22222"],
    image: "/images/collection-1/2S0A9622.webp",
    angles: [
      { label: "Full Drape", src: "/images/collection-1/2S0A9622.webp" },
      { label: "Evening Look", src: "/images/collection-1/2S0A9659.webp" },
      { label: "Border Detail", src: "/images/collection-1/2S0A9670.webp" },
    ],
    displayOrder: 9,
  },
  {
    id: "og-10",
    code: "OG-10",
    serialNo: 10,
    name: "Noor",
    collectionSlug: "og-collection",
    collectionLabel: "The OG Collection",
    sareeColor: "White",
    blouseMaterial: "Brocade",
    workDescription: "",
    description:
      "Pure ivory-white Diamond Chiffon paired with a rich brocade blouse — serene, luminous, and tailored to reflect timeless grace and modern elegance.",
    priceNum: 24500,
    swatchHexes: ["#F7F5F0"],
    image: "/images/collection-1/noor-1.webp",
    angles: [
      { label: "Portrait View", src: "/images/collection-1/noor-1.webp" },
      { label: "Brocade & Detail", src: "/images/collection-1/noor-2.webp" },
      { label: "Editorial View", src: "/images/collection-1/noor-3.webp" },
    ],
    displayOrder: 10,
  },

  // ==========================================================
  // 2nd Collection - Rangreza (10 Sarees)
  // ==========================================================
  {
    id: "rng-1",
    code: "RNG-01",
    serialNo: 1,
    name: "The Shaam",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Shades of wine + White",
    blouseMaterial: "Swiss Cotton",
    workDescription: "Kerdana & moti",
    description:
      "Twilight captured in shades of wine fading into white on Diamond Chiffon, traced with delicate kerdana and moti along a scalloped border.",
    priceNum: 15500,
    swatchHexes: ["#6D1D3A", "#F6F3EC"],
    image: "/images/rangreza-party/IMG_6835.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_6835.webp" },
      { label: "Seated Drape", src: "/images/rangreza-party/IMG_6834.webp" },
      { label: "Editorial View", src: "/images/rangreza-party/IMG_0007.webp" },
      { label: "Sunny Look", src: "/images/rangreza-party/IMG_6832.webp" },
      { label: "Border Detail", src: "/images/rangreza-party/IMG_6833.webp" },
    ],
    displayOrder: 11,
  },
  {
    id: "rng-2",
    code: "RNG-02",
    serialNo: 2,
    name: "The Saanjh",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Shades of coffee + White",
    blouseMaterial: "Swiss Cotton",
    workDescription: "Kerdana & moti",
    description:
      "Warm coffee hues blending softly into white on fluid Diamond Chiffon, finished with subtle kerdana and moti handwork.",
    priceNum: 15500,
    swatchHexes: ["#6F4E37", "#F6F3EC"],
    image: "/images/rangreza-party/the-saanjh-1.webp",
    angles: [{ label: "Flat Lay & Border", src: "/images/rangreza-party/the-saanjh-1.webp" }],
    displayOrder: 12,
  },
  {
    id: "rng-3",
    code: "RNG-03",
    serialNo: 3,
    name: "CHAANDNI",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Yellow + White",
    blouseMaterial: "Pure Silk",
    workDescription: "Surai, white moti",
    description:
      "Moonlit yellow and white Diamond Chiffon embellished with surai and white moti work — made for festive celebrations and sunlit poise.",
    priceNum: 18500,
    swatchHexes: ["#F2C94C", "#F6F3EC"],
    image: "/images/rangreza-party/IMG_8817.webp",
    angles: [{ label: "Border & Drape", src: "/images/rangreza-party/IMG_8817.webp" }],
    displayOrder: 13,
  },
  {
    id: "rng-4",
    code: "RNG-04",
    serialNo: 4,
    name: "Kesariya Noor",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Turquoise + Orange",
    blouseMaterial: "Swiss Cotton",
    workDescription: "Calcutta Zari Work",
    description:
      "Vibrant turquoise meeting warm orange on Diamond Chiffon, elevated with intricate Calcutta zari work and artisanal heritage.",
    priceNum: 21500,
    swatchHexes: ["#28A9B0", "#E87A24"],
    image: "/images/rangreza-party/kesariya-noor-1.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/kesariya-noor-1.webp" },
      { label: "Side Drape", src: "/images/rangreza-party/kesariya-noor-2.webp" },
      { label: "Zari Detail", src: "/images/rangreza-party/kesariya-noor-3.webp" },
    ],
    displayOrder: 14,
  },
  {
    id: "rng-5",
    code: "RNG-05",
    serialNo: 5,
    name: "Adaa",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Pink + Purple + Blue",
    blouseMaterial: "Modale Silk",
    workDescription: "resham & kerdana",
    description:
      "A dreamy gradient of pink, purple, and blue Diamond Chiffon accented with resham and kerdana embroidery — vibrant, fluid, and made just for you.",
    priceNum: 11500,
    swatchHexes: ["#E57399", "#7C4D9C", "#3E7CB1"],
    image: "/images/rangreza-party/IMG_8818.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8818.webp" },
      { label: "Portrait View", src: "/images/rangreza-party/IMG_8819.webp" },
    ],
    displayOrder: 15,
  },
  {
    id: "rng-6",
    code: "RNG-06",
    serialNo: 6,
    name: "Titliii",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Green + Blue",
    blouseMaterial: "Pure Silk",
    workDescription: "",
    description:
      "Lush green melting into cool blue on featherlight Diamond Chiffon — an effortless dual-tone drape made to flutter with quiet grace.",
    priceNum: 13500,
    swatchHexes: ["#3D8B68", "#2B6CB0"],
    image: "/images/rangreza-party/IMG_8820.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8820.webp" },
      { label: "Seated View", src: "/images/rangreza-party/IMG_8821.webp" },
    ],
    displayOrder: 16,
  },
  {
    id: "rng-7",
    code: "RNG-07",
    serialNo: 7,
    name: "Titliii",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Orange + Rani",
    blouseMaterial: "Modale Silk",
    workDescription: "butterfly - sequence",
    description:
      "Fiery orange and rani pink Diamond Chiffon speckled with playful butterfly sequence motifs — spirited, colourful, and handcrafted.",
    priceNum: 13500,
    swatchHexes: ["#E8752A", "#C21E56"],
    image: "/images/rangreza-party/IMG_8822.webp",
    angles: [{ label: "Full Drape", src: "/images/rangreza-party/IMG_8822.webp" }],
    displayOrder: 17,
  },
  {
    id: "rng-8",
    code: "RNG-08",
    serialNo: 8,
    name: "Firoza",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Light blue + White",
    blouseMaterial: "Modale Silk",
    workDescription: "",
    description:
      "Calm sky-blue fading into crisp white on Diamond Chiffon — because true beauty lies in the details, woven slowly, made just for you.",
    priceNum: 22500,
    swatchHexes: ["#92CBE8", "#F6F3EC"],
    image: "/images/rangreza-party/IMG_6869.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_6869.webp" },
      { label: "Border Detail", src: "/images/rangreza-party/IMG_6868.webp" },
    ],
    displayOrder: 18,
  },
  {
    id: "rng-9",
    code: "RNG-09",
    serialNo: 9,
    name: "Padma",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Green + Pink",
    blouseMaterial: "Modale Silk",
    workDescription: "mirror work & resham",
    description:
      "Fresh green and soft pink Diamond Chiffon detailed with mirror work and resham — joyful craft rooted in heritage.",
    priceNum: 17500,
    swatchHexes: ["#4E936C", "#E4829C"],
    image: "/images/rangreza-party/IMG_6849.webp",
    angles: [
      { label: "Duo Standing", src: "/images/rangreza-party/IMG_6849.webp" },
      { label: "Duo Seated", src: "/images/rangreza-party/IMG_6847.webp" },
    ],
    displayOrder: 19,
  },
  {
    id: "rng-10",
    code: "RNG-10",
    serialNo: 10,
    name: "Padma",
    collectionSlug: "rangreza",
    collectionLabel: "Rangreza",
    sareeColor: "Green + Blue",
    blouseMaterial: "Swiss Cotton",
    workDescription: "mirror work & resham",
    description:
      "Earthy green and breezy blue Diamond Chiffon framed with mirror work and resham — light on the body and rich in artisanal detail.",
    priceNum: 17500,
    swatchHexes: ["#4E936C", "#3A78B5"],
    image: "/images/rangreza-party/IMG_6846.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_6846.webp" },
      { label: "Side Drape", src: "/images/rangreza-party/IMG_6848.webp" },
      { label: "Duo Standing", src: "/images/rangreza-party/IMG_6849.webp" },
      { label: "Duo Seated", src: "/images/rangreza-party/IMG_6847.webp" },
    ],
    displayOrder: 20,
  },

  // ==========================================================
  // 3rd Collection - PARTY EDIT (11 Sarees)
  // ==========================================================
  {
    id: "pe-1",
    code: "PE-01",
    serialNo: 1,
    name: "GULMOHAR",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Purple",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "Kerdana & Sequence",
    description:
      "Regal purple Diamond Chiffon bloomed with golden kerdana and sequence motifs — bold, luminous, and crafted for unforgettable evenings.",
    priceNum: 18500,
    swatchHexes: ["#6B3FA0"],
    image: "/images/rangreza-party/IMG_8794.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8794.webp" },
      { label: "Back Drape", src: "/images/rangreza-party/IMG_8792.webp" },
      { label: "Embroidery Detail", src: "/images/rangreza-party/IMG_8793.webp" },
    ],
    displayOrder: 21,
  },
  {
    id: "pe-2",
    code: "PE-02",
    serialNo: 2,
    name: "Wine & Dine",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Wine",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "Black beads - TUBELIGHT moti kerdana sequence",
    description:
      "Deep wine Diamond Chiffon edged with black beads, tubelight moti, kerdana, and sequence — timeless cocktail glamour in an effortless drape.",
    priceNum: 15500,
    swatchHexes: ["#691C32"],
    image: "/images/rangreza-party/IMG_8801.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8801.webp" },
      { label: "Beadwork Detail", src: "/images/rangreza-party/IMG_8800.webp" },
      { label: "Editorial View", src: "/images/rangreza-party/IMG_8802.webp" },
    ],
    displayOrder: 22,
  },
  {
    id: "pe-3",
    code: "PE-03",
    serialNo: 3,
    name: "Matsya",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Red",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "Fish - sequence, dabka, zari & kerdana",
    description:
      "Rich crimson red Diamond Chiffon adorned with sculpted fish motifs in sequence, dabka, zari, and kerdana — crafted for celebratory nights.",
    priceNum: 13500,
    swatchHexes: ["#B72424"],
    image: "/images/rangreza-party/IMG_8810.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8810.webp" },
      { label: "Fish Motif Detail", src: "/images/rangreza-party/IMG_8809.webp" },
    ],
    displayOrder: 23,
  },
  {
    id: "pe-4",
    code: "PE-04",
    serialNo: 4,
    name: "Patangini",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "White",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "Dragonfly - kerdana salma and zari work",
    description:
      "Crisp white Diamond Chiffon embellished with dragonfly motifs in kerdana, salma, and zari work — airy, poised, and statement-making.",
    priceNum: 16500,
    swatchHexes: ["#F7F5F0"],
    image: "/images/rangreza-party/IMG_8813.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8813.webp" },
      { label: "Duo View", src: "/images/rangreza-party/IMG_8814.webp" },
    ],
    displayOrder: 24,
  },
  {
    id: "pe-5",
    code: "PE-05",
    serialNo: 5,
    name: "Nagini",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Grey",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "Snake - moti & kerdana",
    description:
      "Sleek mist-grey Diamond Chiffon accented with sinuous snake motifs in moti and kerdana — bold contemporary craft with timeless poise.",
    priceNum: 16500,
    swatchHexes: ["#85888D"],
    image: "/images/rangreza-party/IMG_8812.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8812.webp" },
      { label: "Back Drape", src: "/images/rangreza-party/IMG_8811.webp" },
    ],
    displayOrder: 25,
  },
  {
    id: "pe-6",
    code: "PE-06",
    serialNo: 6,
    name: "Chandrika",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Rustic Orange",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "moon - moti & kerdana",
    description:
      "Rustic orange, with little moons in moti and kerdana, delicately scattered across the drape. A touch of shimmer, a feeling of nostalgia, made to be cherished for years to come.",
    priceNum: 15500,
    swatchHexes: ["#C55E34"],
    image: "/images/rangreza-party/IMG_8803.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8803.webp" },
      { label: "Back Drape", src: "/images/rangreza-party/IMG_8804.webp" },
      { label: "Duo Seated", src: "/images/rangreza-party/IMG_8806.webp" },
    ],
    displayOrder: 26,
  },
  {
    id: "pe-7",
    code: "PE-07",
    serialNo: 7,
    name: "OLINA",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Olive Green",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "Black beads - TUBELIGHT moti kerdana sequence",
    description:
      "Earthy olive green Diamond Chiffon framed with black beads, tubelight moti, kerdana, and sequence — understated evening elegance.",
    priceNum: 14500,
    swatchHexes: ["#5E6B38"],
    image: "/images/rangreza-party/IMG_8807.webp",
    angles: [
      { label: "Border & Blouse", src: "/images/rangreza-party/IMG_8807.webp" },
      { label: "Pleats & Border", src: "/images/rangreza-party/IMG_8808.webp" },
    ],
    displayOrder: 27,
  },
  {
    id: "pe-8",
    code: "PE-08",
    serialNo: 8,
    name: "Flower Girl",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Beige",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "white moti & floral",
    description:
      "Soft beige Diamond Chiffon dotted with white moti pearls and delicate floral detailing — graceful, romantic, and light as air.",
    priceNum: 16500,
    swatchHexes: ["#DFD1B8"],
    image: "/images/rangreza-party/IMG_8799.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8799.webp" },
      { label: "Side Drape", src: "/images/rangreza-party/IMG_8797.webp" },
      { label: "Back Drape", src: "/images/rangreza-party/IMG_8798.webp" },
    ],
    displayOrder: 28,
  },
  {
    id: "pe-9",
    code: "PE-09",
    serialNo: 9,
    name: "RAATRANI",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Black",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "tornado - kerdana & sequence",
    description:
      "Midnight black Diamond Chiffon sparked with swirling tornado motifs in kerdana and sequence — crafted to shimmer under evening lights.",
    priceNum: 19500,
    swatchHexes: ["#1E1C1A"],
    image: "/images/rangreza-party/IMG_8795.webp",
    angles: [
      { label: "Motif & Drape", src: "/images/rangreza-party/IMG_8795.webp" },
      { label: "Back Drape", src: "/images/rangreza-party/IMG_8796.webp" },
    ],
    displayOrder: 29,
  },
  {
    id: "pe-10",
    code: "PE-10",
    serialNo: 10,
    name: "Chandrika",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Dark Green",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "moon",
    description:
      "Deep forest green Diamond Chiffon sprinkled with crescent moon motifs — poised, luminous, and timeless after dusk.",
    priceNum: 15500,
    swatchHexes: ["#1C4E3A"],
    image: "/images/rangreza-party/IMG_8805.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8805.webp" },
      { label: "Duo Seated", src: "/images/rangreza-party/IMG_8806.webp" },
    ],
    displayOrder: 30,
  },
  {
    id: "pe-11",
    code: "PE-11",
    serialNo: 11,
    name: "Mriganayani",
    collectionSlug: "party-edit",
    collectionLabel: "Party Edit",
    sareeColor: "Navy Blue",
    blouseMaterial: "Georgette 40gsm",
    workDescription: "deer - Kerdana Work",
    description:
      "Classic navy blue Diamond Chiffon detailed with delicate deer motifs in fine kerdana work — understated heritage luxury for evening soirées.",
    priceNum: 16500,
    swatchHexes: ["#1C2E4A"],
    image: "/images/rangreza-party/IMG_8816.webp",
    angles: [
      { label: "Full Drape", src: "/images/rangreza-party/IMG_8816.webp" },
      { label: "Deer Motif Detail", src: "/images/rangreza-party/IMG_8815.webp" },
      { label: "Duo View", src: "/images/rangreza-party/IMG_8814.webp" },
    ],
    displayOrder: 31,
  },

  // ==========================================================
  // Lehariya Season (10 Sarees)
  // ==========================================================
  {
    id: "ls-1",
    code: "LS-01",
    serialNo: 1,
    name: "Lehariya — Pastel",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Pastel",
    blouseMaterial: "Modale Silk",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#EED6DF", "#D3E4DC", "#F5E7C6"],
    displayOrder: 32,
  },
  {
    id: "ls-2",
    code: "LS-02",
    serialNo: 2,
    name: "Lehariya — Blue & Dark Blue",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Blue & dark blue",
    blouseMaterial: "Modale Silk",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#5B9BD5", "#1B3B6F"],
    displayOrder: 33,
  },
  {
    id: "ls-3",
    code: "LS-03",
    serialNo: 3,
    name: "Lehariya — Pink & Dark Blue",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Pink and dark blue",
    blouseMaterial: "Cotton",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#E57CA1", "#1B3B6F"],
    displayOrder: 34,
  },
  {
    id: "ls-4",
    code: "LS-04",
    serialNo: 4,
    name: "Lehariya — Blue & Red",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Blue & red",
    blouseMaterial: "Swiss Cotton",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#2D6EB5", "#C42E2E"],
    displayOrder: 35,
  },
  {
    id: "ls-5",
    code: "LS-05",
    serialNo: 5,
    name: "Lehariya — Red Purple",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Red Purple",
    blouseMaterial: "Swiss Cotton",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#B8283B", "#6D3580"],
    displayOrder: 36,
  },
  {
    id: "ls-6",
    code: "LS-06",
    serialNo: 6,
    name: "Lehariya — Yellow & Blue",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Yellow & Blue",
    blouseMaterial: "Swiss Cotton",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#F0C43E", "#2D6EB5"],
    displayOrder: 37,
  },
  {
    id: "ls-7",
    code: "LS-07",
    serialNo: 7,
    name: "Lehariya — Red & Pink",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Red and pink",
    blouseMaterial: "Swiss Cotton",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#C42E2E", "#EA7CA1"],
    displayOrder: 38,
  },
  {
    id: "ls-8",
    code: "LS-08",
    serialNo: 8,
    name: "Lehariya — Rani & Green",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Rani & green",
    blouseMaterial: "Swiss Cotton",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#C21E56", "#3E8B5B"],
    displayOrder: 39,
  },
  {
    id: "ls-9",
    code: "LS-09",
    serialNo: 9,
    name: "Lehariya — Orange & Peach",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Orange and Peach",
    blouseMaterial: "Pure Crepe",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#E87A24", "#F5B89A"],
    displayOrder: 40,
  },
  {
    id: "ls-10",
    code: "LS-10",
    serialNo: 10,
    name: "Lehariya — Rani & Light Pink",
    collectionSlug: "lehariya-season",
    collectionLabel: "Lehariya Season",
    sareeColor: "Rani & light pink",
    blouseMaterial: "Pure Crepe",
    workDescription: "",
    priceNum: 8500,
    swatchHexes: ["#C21E56", "#F4BAC9"],
    displayOrder: 41,
  },
];

export const SAREES: Saree[] = RAW_SAREES.map(createSaree);
