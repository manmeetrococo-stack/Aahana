export type CategoryId = "rings" | "necklaces" | "earrings" | "bracelets";

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
};

export type ProductImage = {
  src: string;
  label: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  compareAt?: number;
  description: string;
  details: string[];
  materials: string;
  image: string;
  gallery: ProductImage[];
  badge?: "New" | "Bestseller" | "Limited";
  featured?: boolean;
  sizes?: string[];
};

export const jewelleryImages = {
  ringDiamond:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Ring_MET_LC-91_1_1163.jpg/1280px-Ring_MET_LC-91_1_1163.jpg",
  ringMughal:
    "https://upload.wikimedia.org/wikipedia/commons/1/13/Ring%2C_Mughal_India%2C_18th_century.jpg",
  ringRuby:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Burmese_ruby_gemstone%2C_within_a_22k_gold_ring%2C_in_West_Bengal%2C_India%2C_photographed_by_Yogabrata_Chakraborty%2C_on_May_6%2C_2023.jpg/1280px-Burmese_ruby_gemstone%2C_within_a_22k_gold_ring%2C_in_West_Bengal%2C_India%2C_photographed_by_Yogabrata_Chakraborty%2C_on_May_6%2C_2023.jpg",
  necklaceKundan:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/British_Museum_The_Islamic_world_Necklace_Kundan_India_21022019_7703.jpg/1280px-British_Museum_The_Islamic_world_Necklace_Kundan_India_21022019_7703.jpg",
  necklaceHansli:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Hansli_%28necklace%29%2C_India%2C_possibly_Bikaner%2C_Rajasthan%2C_Mughal_period%2C_18th_century%2C_gold%2C_diamonds%2C_pearls%2C_enamel_-_Royal_Ontario_Museum_-_DSC04553.JPG/1280px-Hansli_%28necklace%29%2C_India%2C_possibly_Bikaner%2C_Rajasthan%2C_Mughal_period%2C_18th_century%2C_gold%2C_diamonds%2C_pearls%2C_enamel_-_Royal_Ontario_Museum_-_DSC04553.JPG",
  necklaceTraditional:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Indian_traditional_necklace.jpg/1280px-Indian_traditional_necklace.jpg",
  mangalsutraDiamond:
    "https://upload.wikimedia.org/wikipedia/commons/e/e9/Diamon_Mangalsutra.webp",
  mangalsutraClassic:
    "https://upload.wikimedia.org/wikipedia/commons/7/71/Indian_Mangalsutra.jpg",
  earringsJhumka:
    "https://upload.wikimedia.org/wikipedia/commons/3/3a/Golden_jhumka_earrings.jpg",
  earringsChandbali:
    "https://upload.wikimedia.org/wikipedia/commons/9/92/Chandbali_earrings.jpg",
  earringsKemp:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Kemp_chandbali_earrings.jpg/1280px-Kemp_chandbali_earrings.jpg",
  earringsIndian:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Indian_earrings_by_Vibhabamba.jpg/1280px-Indian_earrings_by_Vibhabamba.jpg",
  bangles916:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/916_Bangles.jpg/1280px-916_Bangles.jpg",
  kadaSapphire:
    "https://upload.wikimedia.org/wikipedia/commons/7/7e/Gold_Kada_with_sapphires%2C_Madras%2C_19th_century_CE%2C_V%26A_Museum%2C_London.jpg",
  braceletMet23:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Bracelet_MET_LC-15_95_23.jpg/1280px-Bracelet_MET_LC-15_95_23.jpg",
  braceletMet27:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Bracelet_MET_LC-15_95_27.jpg/1280px-Bracelet_MET_LC-15_95_27.jpg",
  braceletMughal:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/%E8%8E%AB%E8%87%A5%E5%85%92%E7%8E%8B%E6%9C%9D_%E9%91%B2%E9%87%91%E9%91%B2%E5%AF%B6%E7%8E%89%E8%87%82%E9%87%A7-Bracelet_MET_DP108025.jpg/1280px-%E8%8E%AB%E8%87%A5%E5%85%92%E7%8E%8B%E6%9C%9D_%E9%91%B2%E9%87%91%E9%91%B2%E5%AF%B6%E7%8E%89%E8%87%82%E9%87%A7-Bracelet_MET_DP108025.jpg",
  templeJewellery:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Temple_Jewellery_Modern_Designs.jpg/1280px-Temple_Jewellery_Modern_Designs.jpg",
  meenakari:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Meenakari.jpg/1280px-Meenakari.jpg",
  jewelryDesigning:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Jewelry_designing_%28edited%29.jpg/1280px-Jewelry_designing_%28edited%29.jpg",
  maangTikka:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Maang_Tikka.jpg/1280px-Maang_Tikka.jpg",
  necklaceHimachali:
    "https://upload.wikimedia.org/wikipedia/commons/3/32/Himachali_Gold_Necklace_with_Meenakari%2C_Kangra_Culture%2C_Himachal_Pradesh.jpg",
  bridePortrait:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Bride_with_Indian_bridal_jewellery_IMG_3584.jpg/1280px-Bride_with_Indian_bridal_jewellery_IMG_3584.jpg",
  brideHappy:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Happy_bride_with_Indian_bridal_jewellery_IMG_3589.jpg/1280px-Happy_bride_with_Indian_bridal_jewellery_IMG_3589.jpg",
  bridalGold:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Bridal_gold_jewellery_in_Bangladeshi_wedding.jpg/1280px-Bridal_gold_jewellery_in_Bangladeshi_wedding.jpg",
} as const;

export type JewelleryImageKey = keyof typeof jewelleryImages;

export function jewelleryImage(key: JewelleryImageKey): string {
  return jewelleryImages[key];
}

function galleryImage(
  key: JewelleryImageKey,
  label: string,
  alt: string
): ProductImage {
  return { src: jewelleryImages[key], label, alt };
}

export const categories: Category[] = [
  {
    id: "rings",
    name: "Rings",
    description: "Adjustable AD rings, kundan bands and signets for every day.",
    image: jewelleryImage("ringDiamond"),
  },
  {
    id: "necklaces",
    name: "Necklaces",
    description: "Kundan sets, mangalsutra and layered chains.",
    image: jewelleryImage("necklaceKundan"),
  },
  {
    id: "earrings",
    name: "Earrings",
    description: "Jhumkas, chandbalis and lightweight everyday studs.",
    image: jewelleryImage("earringsJhumka"),
  },
  {
    id: "bracelets",
    name: "Bracelets",
    description: "Tennis bracelets, woven bangles and charm bracelets.",
    image: jewelleryImage("bangles916"),
  },
];

const ringSizes = ["8", "10", "12", "14", "16"];

export const products: Product[] = [
  {
    slug: "meera-solitaire-halo-ring",
    name: "Meera Halo Solitaire Ring",
    category: "rings",
    price: 1299,
    compareAt: 1799,
    description:
      "A sparkling American diamond solitaire framed by a pavé halo, finished in 18k gold plating. The adjustable band sits comfortably all day — our most-loved cocktail ring.",
    details: [
      "18k gold-plated brass with anti-tarnish coating",
      "6mm American diamond centre with pavé halo",
      "Adjustable free-size band (Indian 12–16)",
      "Skin-safe, nickel-free alloy",
    ],
    materials: "18k gold-plated brass · American diamond",
    image: jewelleryImage("ringDiamond"),
    gallery: [
      galleryImage("ringDiamond", "Front", "Meera Halo Solitaire Ring — front view"),
      galleryImage("ringRuby", "Stone detail", "Meera Halo Solitaire Ring — the halo and centre stone"),
      galleryImage("ringMughal", "Alternate view", "Meera Halo Solitaire Ring — the adjustable band"),
      galleryImage("jewelryDesigning", "At the studio", "Meera Halo Solitaire Ring — being finished by hand"),
    ],
    badge: "Bestseller",
    featured: true,
    sizes: ringSizes,
  },
  {
    slug: "ananya-diamond-band",
    name: "Ananya Crystal Band",
    category: "rings",
    price: 899,
    description:
      "A slender eternity-style band set with a line of star-set American diamonds in a bright rhodium finish. Stack it with your favourites or wear it alone.",
    details: [
      "Rhodium-plated brass, tarnish resistant",
      "0.42ct look with star-set American diamonds",
      "Slim 2mm comfort-fit band",
      "Available in five Indian sizes",
    ],
    materials: "Rhodium-plated brass · American diamond",
    image: jewelleryImage("ringMughal"),
    gallery: [
      galleryImage("ringMughal", "Front", "Ananya Crystal Band — front view"),
      galleryImage("ringDiamond", "Stone detail", "Ananya Crystal Band — the crystal line"),
      galleryImage("ringRuby", "Alternate view", "Ananya Crystal Band — the slim band profile"),
      galleryImage("meenakari", "Hand finish", "Ananya Crystal Band — the hand-finished setting"),
    ],
    featured: true,
    sizes: ringSizes,
  },
  {
    slug: "gulabi-sapphire-ring",
    name: "Gulabi Pink Stone Ring",
    category: "rings",
    price: 1199,
    compareAt: 1499,
    description:
      "A cushion-cut pink cubic zirconia held by four sculpted claws in warm gold plating. Made for the days you want a little colour on your hand.",
    details: [
      "18k gold-plated brass",
      "8mm pink cubic zirconia centre",
      "Four-claw setting with crystal collar",
      "Adjustable free-size band",
    ],
    materials: "18k gold-plated brass · Cubic zirconia",
    image: jewelleryImage("ringRuby"),
    gallery: [
      galleryImage("ringRuby", "Front", "Gulabi Pink Stone Ring — front view"),
      galleryImage("ringDiamond", "Stone detail", "Gulabi Pink Stone Ring — the cushion-cut pink stone"),
      galleryImage("ringMughal", "Alternate view", "Gulabi Pink Stone Ring — the sculpted claws"),
      galleryImage("jewelryDesigning", "At the studio", "Gulabi Pink Stone Ring — being set by hand"),
    ],
    badge: "Limited",
    featured: true,
    sizes: ringSizes,
  },
  {
    slug: "rani-signet-ring",
    name: "Rani Engraved Signet Ring",
    category: "rings",
    price: 699,
    description:
      "A softly domed signet with a hand-engraved lotus border, plated in rich antique gold. Substantial enough for every day, festive enough for a wedding.",
    details: [
      "22k gold-plated brass, antique finish",
      "Hand-engraved lotus border",
      "12mm face with comfort-fit band",
      "Adjustable free-size band",
    ],
    materials: "22k gold-plated brass",
    image: jewelleryImage("ringRuby"),
    gallery: [
      galleryImage("ringRuby", "Front", "Rani Engraved Signet Ring — front view"),
      galleryImage("ringMughal", "Alternate view", "Rani Engraved Signet Ring — the domed face"),
      galleryImage("ringDiamond", "Detail", "Rani Engraved Signet Ring — the engraved lotus border"),
      galleryImage("meenakari", "Hand engraving", "Rani Engraved Signet Ring — the hand-engraved border"),
    ],
    sizes: ringSizes,
  },
  {
    slug: "lakshmi-kundan-pendant",
    name: "Lakshmi Kundan Pendant Set",
    category: "necklaces",
    price: 1499,
    compareAt: 1899,
    description:
      "A kundan-style pendant of Lakshmi worked with uncut-look stones and finished with meenakari enamel on the reverse, suspended from a fine gold-tone chain.",
    details: [
      "22k gold-plated brass",
      "Kundan setting with American diamond polki-look stones",
      "Meenakari enamel on the reverse",
      "45cm chain with 2cm extender",
    ],
    materials: "Gold-plated brass · Kundan · American diamond",
    image: jewelleryImage("necklaceKundan"),
    gallery: [
      galleryImage("necklaceKundan", "Front", "Lakshmi Kundan Pendant Set — front view"),
      galleryImage("necklaceHansli", "Alternate view", "Lakshmi Kundan Pendant Set — the kundan setting"),
      galleryImage("templeJewellery", "Setting detail", "Lakshmi Kundan Pendant Set — the polki-style stones and enamel reverse"),
      galleryImage("bridePortrait", "Styled", "Lakshmi Kundan Pendant Set — worn for a wedding"),
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "moti-pearl-drop-necklace",
    name: "Moti Pearl Drop Necklace",
    category: "necklaces",
    price: 999,
    description:
      "A luminous faux pearl suspended from a fine gold-tone chain with a sparkling crystal cap. The easiest way to dress up a simple neckline.",
    details: [
      "18k gold-plated brass chain",
      "9mm lustrous faux pearl drop",
      "Crystal-set cap",
      "42cm chain with extender",
    ],
    materials: "18k gold-plated brass · Faux pearl",
    image: jewelleryImage("necklaceHansli"),
    gallery: [
      galleryImage("necklaceHansli", "Front", "Moti Pearl Drop Necklace — front view"),
      galleryImage("necklaceTraditional", "Alternate view", "Moti Pearl Drop Necklace — the pearl drop"),
      galleryImage("meenakari", "Detail", "Moti Pearl Drop Necklace — the crystal cap"),
      galleryImage("brideHappy", "Styled", "Moti Pearl Drop Necklace — worn on the neck"),
    ],
    featured: true,
  },
  {
    slug: "sanjh-temple-chain",
    name: "Sanjh Temple Necklace",
    category: "necklaces",
    price: 1299,
    description:
      "An antique-finish temple necklace with hand-chased motifs and a soft matte patina. Wear it solo or layer it with a kundan pendant for the festive season.",
    details: [
      "22k gold-plated brass",
      "Hand-chased temple motifs",
      "Antique matte finish with anti-tarnish coat",
      "50cm length with adjustable clasp",
    ],
    materials: "22k gold-plated brass · Antique finish",
    image: jewelleryImage("templeJewellery"),
    gallery: [
      galleryImage("templeJewellery", "Front", "Sanjh Temple Necklace — front view"),
      galleryImage("necklaceTraditional", "Alternate view", "Sanjh Temple Necklace — the chased motifs"),
      galleryImage("necklaceKundan", "Detail", "Sanjh Temple Necklace — the antique matte finish"),
      galleryImage("bridePortrait", "Styled", "Sanjh Temple Necklace — layered for a festive look"),
    ],
    badge: "New",
  },
  {
    slug: "aaina-mangalsutra",
    name: "Aaina Mangalsutra",
    category: "necklaces",
    price: 799,
    compareAt: 999,
    description:
      "A modern mangalsutra: a fine gold-tone chain with hand-strung black beads and a single crystal at the centre. Light enough for every day, meaningful for the day itself.",
    details: [
      "18k gold-plated alloy chain",
      "Crystal centre stone",
      "Hand-strung black beads",
      "48cm chain with 2cm extender",
    ],
    materials: "18k gold-plated alloy · American diamond",
    image: jewelleryImage("mangalsutraDiamond"),
    gallery: [
      galleryImage("mangalsutraDiamond", "Front", "Aaina Mangalsutra — front view"),
      galleryImage("mangalsutraClassic", "Alternate view", "Aaina Mangalsutra — the black bead strand"),
      galleryImage("brideHappy", "Styled", "Aaina Mangalsutra — worn on the neck"),
      galleryImage("meenakari", "Detail", "Aaina Mangalsutra — the centre crystal"),
    ],
    badge: "Bestseller",
  },
  {
    slug: "moti-pearl-stud-earrings",
    name: "Moti Pearl Stud Earrings",
    category: "earrings",
    price: 499,
    description:
      "Perfectly round faux pearls set on slim gold-tone posts. The everyday stud, done properly — and the pair we reach for most.",
    details: [
      "18k gold-plated brass posts",
      "8mm lustrous faux pearls",
      "Secure butterfly backs",
      "Skin-safe, nickel-free",
    ],
    materials: "18k gold-plated brass · Faux pearl",
    image: jewelleryImage("earringsIndian"),
    gallery: [
      galleryImage("earringsIndian", "Front", "Moti Pearl Stud Earrings — front view"),
      galleryImage("earringsJhumka", "Alternate view", "Moti Pearl Stud Earrings — the pearl posts"),
      galleryImage("earringsKemp", "Detail", "Moti Pearl Stud Earrings — the gold-tone setting"),
      galleryImage("brideHappy", "Styled", "Moti Pearl Stud Earrings — worn as a pair"),
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "chandbali-diamond-drops",
    name: "Chandbali Crystal Drops",
    category: "earrings",
    price: 1099,
    compareAt: 1399,
    description:
      "A crescent chandbali with graduated crystals falling in a soft line from a hidden hinge, moving with you. An evening earring that never feels heavy.",
    details: [
      "Rhodium-plated brass",
      "Crystal stones with American diamond accents",
      "42mm lightweight drop",
      "Post and butterfly fitting",
    ],
    materials: "Rhodium-plated brass · American diamond",
    image: jewelleryImage("earringsChandbali"),
    gallery: [
      galleryImage("earringsChandbali", "Front", "Chandbali Crystal Drops — front view"),
      galleryImage("earringsKemp", "Alternate view", "Chandbali Crystal Drops — the crescent drops"),
      galleryImage("earringsIndian", "Detail", "Chandbali Crystal Drops — the graduated stones"),
      galleryImage("bridePortrait", "Styled", "Chandbali Crystal Drops — worn for the evening"),
    ],
    featured: true,
  },
  {
    slug: "jhumka-earrings",
    name: "Meenakari Jhumka Earrings",
    category: "earrings",
    price: 649,
    description:
      "Hand-finished jhumkas with delicate gold-tone bells and a touch of meenakari enamel. Lightweight enough for a long wedding, pretty enough for everything else.",
    details: [
      "22k gold-plated brass",
      "22mm dome with tiny hanging bells",
      "Meenakari enamel detailing",
      "Hinged snap closure",
    ],
    materials: "22k gold-plated brass · Meenakari enamel",
    image: jewelleryImage("earringsJhumka"),
    gallery: [
      galleryImage("earringsJhumka", "Front", "Meenakari Jhumka Earrings — front view"),
      galleryImage("earringsKemp", "Alternate view", "Meenakari Jhumka Earrings — the bell dome"),
      galleryImage("earringsIndian", "Detail", "Meenakari Jhumka Earrings — the tiny hanging bells"),
      galleryImage("brideHappy", "Styled", "Meenakari Jhumka Earrings — worn for a wedding"),
    ],
    badge: "New",
    featured: true,
  },
  {
    slug: "kiran-ear-cuff",
    name: "Kiran Gold Ear Cuff",
    category: "earrings",
    price: 399,
    description:
      "A sculpted cuff that curves around the ear without a piercing. Wear it high on the helix for a quiet line of gold, or stack it with studs.",
    details: [
      "18k gold-plated brass",
      "9mm opening, adjustable fit",
      "No piercing required",
      "Sold singly",
    ],
    materials: "18k gold-plated brass",
    image: jewelleryImage("earringsKemp"),
    gallery: [
      galleryImage("earringsKemp", "Front", "Kiran Gold Ear Cuff — front view"),
      galleryImage("earringsIndian", "Alternate view", "Kiran Gold Ear Cuff — the curved cuff"),
      galleryImage("earringsJhumka", "Detail", "Kiran Gold Ear Cuff — the opening and fit"),
      galleryImage("jewelryDesigning", "At the studio", "Kiran Gold Ear Cuff — being shaped by hand"),
    ],
  },
  {
    slug: "naya-tennis-bracelet",
    name: "Naya Crystal Tennis Bracelet",
    category: "bracelets",
    price: 1499,
    compareAt: 1999,
    description:
      "A continuous line of claw-set American diamonds on a fluid rhodium frame. The clasp is integrated so the sparkle stays unbroken around the wrist.",
    details: [
      "Rhodium-plated brass",
      "2.0ct look with American diamond line",
      "17cm length, 3mm width",
      "Secure double-lock clasp",
    ],
    materials: "Rhodium-plated brass · American diamond",
    image: jewelleryImage("braceletMet23"),
    gallery: [
      galleryImage("braceletMet23", "Front", "Naya Crystal Tennis Bracelet — front view"),
      galleryImage("braceletMet27", "Alternate view", "Naya Crystal Tennis Bracelet — the crystal line"),
      galleryImage("braceletMughal", "Detail", "Naya Crystal Tennis Bracelet — the secure clasp"),
      galleryImage("bridalGold", "Styled", "Naya Crystal Tennis Bracelet — worn on the wrist"),
    ],
    featured: true,
  },
  {
    slug: "gota-gold-bangle",
    name: "Gota Woven Gold Bangle",
    category: "bracelets",
    price: 749,
    description:
      "Hand-woven gold-tone strands form a supple bangle that adjusts to the wrist. A sculptural piece with no visible clasp — made to be worn in stacks.",
    details: [
      "18k gold-plated brass",
      "Open bangle, adjustable fit",
      "14mm width",
      "Anti-tarnish coating",
    ],
    materials: "18k gold-plated brass",
    image: jewelleryImage("bangles916"),
    gallery: [
      galleryImage("bangles916", "Front", "Gota Woven Gold Bangle — front view"),
      galleryImage("kadaSapphire", "Alternate view", "Gota Woven Gold Bangle — the woven strands"),
      galleryImage("braceletMughal", "Detail", "Gota Woven Gold Bangle — the open adjustable fit"),
      galleryImage("bridalGold", "Styled", "Gota Woven Gold Bangle — stacked for a wedding"),
    ],
    badge: "New",
  },
  {
    slug: "nazar-charm-bracelet",
    name: "Nazar Charm Bracelet",
    category: "bracelets",
    price: 549,
    description:
      "A fine cable bracelet with a single hand-engraved nazar charm in warm gold plating. Layer it with bangles or wear it alone as your everyday lucky piece.",
    details: [
      "18k gold-plated brass",
      "16cm chain with 2cm extender",
      "One engraved nazar charm included",
      "Lobster clasp closure",
    ],
    materials: "18k gold-plated brass",
    image: jewelleryImage("braceletMet27"),
    gallery: [
      galleryImage("braceletMet27", "Front", "Nazar Charm Bracelet — front view"),
      galleryImage("braceletMet23", "Alternate view", "Nazar Charm Bracelet — the fine cable chain"),
      galleryImage("kadaSapphire", "Detail", "Nazar Charm Bracelet — the engraved nazar charm"),
      galleryImage("bridalGold", "Styled", "Nazar Charm Bracelet — worn on the wrist"),
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const shippingThreshold = 999;
export const shippingFee = 79;
