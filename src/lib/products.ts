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
    description: "Solitaires, kundan bands and signets set by hand.",
    image: jewelleryImage("ringDiamond"),
  },
  {
    id: "necklaces",
    name: "Necklaces",
    description: "Mangalsutra, temple chains and pendants to layer.",
    image: jewelleryImage("necklaceKundan"),
  },
  {
    id: "earrings",
    name: "Earrings",
    description: "Jhumkas, chandbali and quiet everyday studs.",
    image: jewelleryImage("earringsJhumka"),
  },
  {
    id: "bracelets",
    name: "Bracelets",
    description: "Tennis lines, gold bangles and charm bracelets.",
    image: jewelleryImage("bangles916"),
  },
];

const ringSizes = ["8", "10", "12", "14", "16"];

export const products: Product[] = [
  {
    slug: "meera-solitaire-halo-ring",
    name: "Meera Solitaire Halo Ring",
    category: "rings",
    price: 124000,
    compareAt: 138000,
    description:
      "A brilliant-cut solitaire framed by a halo of pavé diamonds, set in 18k gold. The band is tapered by hand so it sits close to the finger — our most requested engagement ring.",
    details: [
      "18k hallmarked yellow gold",
      "0.65ct lab-grown centre stone, G colour, VS clarity",
      "1.6mm tapered band",
      "Hand-finished in our Jaipur atelier",
    ],
    materials: "18k hallmarked gold · Lab-grown diamond",
    image: jewelleryImage("ringDiamond"),
    gallery: [
      galleryImage("ringDiamond", "Front", "Meera Solitaire Halo Ring — front view"),
      galleryImage("ringRuby", "Stone detail", "Meera Solitaire Halo Ring — the centre stone and halo"),
      galleryImage("ringMughal", "Alternate view", "Meera Solitaire Halo Ring — the band and setting"),
      galleryImage("jewelleryDesigning", "At the bench", "Meera Solitaire Halo Ring — being finished at the Jaipur bench"),
    ],
    badge: "Bestseller",
    featured: true,
    sizes: ringSizes,
  },
  {
    slug: "ananya-diamond-band",
    name: "Ananya Diamond Band",
    category: "rings",
    price: 74500,
    description:
      "A slender eternity band scattered with star-set diamonds, designed to stack with wedding bangles or be worn alone. Each stone is chosen for its fire before setting.",
    details: [
      "18k hallmarked white gold",
      "0.42ct total diamond weight",
      "2mm band, star-set stones",
      "Available in five Indian sizes",
    ],
    materials: "18k hallmarked white gold · Lab-grown diamond",
    image: jewelleryImage("ringMughal"),
    gallery: [
      galleryImage("ringMughal", "Front", "Ananya Diamond Band — front view"),
      galleryImage("ringDiamond", "Stone detail", "Ananya Diamond Band — the star-set diamonds"),
      galleryImage("ringRuby", "Alternate view", "Ananya Diamond Band — the band profile"),
      galleryImage("meenakari", "Hand finish", "Ananya Diamond Band — hand-finishing the band"),
    ],
    featured: true,
    sizes: ringSizes,
  },
  {
    slug: "gulabi-sapphire-ring",
    name: "Gulabi Sapphire Ring",
    category: "rings",
    price: 168000,
    description:
      "A cushion-cut pink sapphire held by four sculpted claws, with a hidden diamond set into the gallery. Made to order in our Jaipur atelier.",
    details: [
      "18k hallmarked yellow gold",
      "1.1ct lab-grown pink sapphire",
      "Hidden 0.03ct diamond in the gallery",
      "Made to order in 3 weeks",
    ],
    materials: "18k hallmarked gold · Lab-grown sapphire",
    image: jewelleryImage("ringRuby"),
    gallery: [
      galleryImage("ringRuby", "Front", "Gulabi Sapphire Ring — front view"),
      galleryImage("ringDiamond", "Stone detail", "Gulabi Sapphire Ring — the cushion-cut sapphire"),
      galleryImage("ringMughal", "Alternate view", "Gulabi Sapphire Ring — the sculpted claws"),
      galleryImage("jewelleryDesigning", "At the bench", "Gulabi Sapphire Ring — being made to order at the bench"),
    ],
    badge: "Limited",
    featured: true,
    sizes: ringSizes,
  },
  {
    slug: "rani-signet-ring",
    name: "Rani Signet Ring",
    category: "rings",
    price: 38500,
    description:
      "A softly domed signet with a hand-engraved lotus border. Substantial enough to wear every day, refined enough for a wedding or a festival.",
    details: [
      "22k BIS-hallmarked gold",
      "Hand-engraved lotus border",
      "12mm face, comfort-fit band",
      "Complimentary engraving available",
    ],
    materials: "22k BIS-hallmarked gold",
    image: jewelleryImage("ringRuby"),
    gallery: [
      galleryImage("ringRuby", "Front", "Rani Signet Ring — front view"),
      galleryImage("ringMughal", "Alternate view", "Rani Signet Ring — the domed face"),
      galleryImage("ringDiamond", "Detail", "Rani Signet Ring — the engraved lotus border"),
      galleryImage("meenakari", "Hand engraving", "Rani Signet Ring — the hand-engraved border"),
    ],
    sizes: ringSizes,
  },
  {
    slug: "lakshmi-kundan-pendant",
    name: "Lakshmi Kundan Pendant",
    category: "necklaces",
    price: 62000,
    description:
      "A kundan-set pendant of Lakshmi, worked in uncut polki diamonds and finished with meenakari enamel on the reverse. Suspended from a fine hand-drawn gold chain.",
    details: [
      "22k BIS-hallmarked gold",
      "Uncut polki diamonds, kundan setting",
      "Hand-painted meenakari on the reverse",
      "45cm chain with 2cm extender",
    ],
    materials: "22k hallmarked gold · Polki diamond · Enamel",
    image: jewelleryImage("necklaceKundan"),
    gallery: [
      galleryImage("necklaceKundan", "Front", "Lakshmi Kundan Pendant — front view"),
      galleryImage("necklaceHansli", "Alternate view", "Lakshmi Kundan Pendant — the kundan setting"),
      galleryImage("templeJewellery", "Setting detail", "Lakshmi Kundan Pendant — the polki stones and meenakari reverse"),
      galleryImage("bridePortrait", "Styled", "Lakshmi Kundan Pendant — worn for a wedding"),
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "moti-pearl-drop-necklace",
    name: "Moti Pearl Drop Necklace",
    category: "necklaces",
    price: 48500,
    description:
      "A hand-matched freshwater pearl suspended from a fine gold chain, with a hand-set diamond cap. Pearls are chosen one by one for lustre and shape.",
    details: [
      "18k hallmarked yellow gold",
      "9mm freshwater pearl",
      "0.05ct diamond cap",
      "42cm chain",
    ],
    materials: "18k hallmarked gold · Freshwater pearl",
    image: jewelleryImage("necklaceHansli"),
    gallery: [
      galleryImage("necklaceHansli", "Front", "Moti Pearl Drop Necklace — front view"),
      galleryImage("necklaceTraditional", "Alternate view", "Moti Pearl Drop Necklace — the pearl drop"),
      galleryImage("meenakari", "Detail", "Moti Pearl Drop Necklace — the hand-set diamond cap"),
      galleryImage("brideHappy", "Styled", "Moti Pearl Drop Necklace — worn on the neck"),
    ],
    featured: true,
  },
  {
    slug: "sanjh-temple-chain",
    name: "Sanjh Temple Chain",
    category: "necklaces",
    price: 32000,
    description:
      "An antique-finish temple chain with hand-chased motifs and a soft matte patina. Wear it solo, or layer it with the Lakshmi pendant for a festive look.",
    details: [
      "22k BIS-hallmarked gold",
      "Hand-chased temple motifs",
      "Antique matte finish",
      "50cm length with adjustable clasp",
    ],
    materials: "22k BIS-hallmarked gold",
    image: jewelleryImage("templeJewellery"),
    gallery: [
      galleryImage("templeJewellery", "Front", "Sanjh Temple Chain — front view"),
      galleryImage("necklaceTraditional", "Alternate view", "Sanjh Temple Chain — the chased motifs"),
      galleryImage("necklaceKundan", "Detail", "Sanjh Temple Chain — the antique matte finish"),
      galleryImage("bridePortrait", "Styled", "Sanjh Temple Chain — layered for a festive look"),
    ],
    badge: "New",
  },
  {
    slug: "aaina-mangalsutra",
    name: "Aaina Mangalsutra",
    category: "necklaces",
    price: 56000,
    description:
      "A modern mangalsutra: a fine gold chain with black beads and a single diamond at the centre. Light enough for every day, meaningful enough for the day itself.",
    details: [
      "18k hallmarked yellow gold",
      "0.12ct lab-grown diamond",
      "Hand-strung black beads",
      "48cm chain with 2cm extender",
    ],
    materials: "18k hallmarked gold · Lab-grown diamond",
    image: jewelleryImage("mangalsutraDiamond"),
    gallery: [
      galleryImage("mangalsutraDiamond", "Front", "Aaina Mangalsutra — front view"),
      galleryImage("mangalsutraClassic", "Alternate view", "Aaina Mangalsutra — the black bead strand"),
      galleryImage("brideHappy", "Styled", "Aaina Mangalsutra — worn on the neck"),
      galleryImage("meenakari", "Detail", "Aaina Mangalsutra — the centre diamond"),
    ],
    badge: "Bestseller",
  },
  {
    slug: "moti-pearl-stud-earrings",
    name: "Moti Pearl Stud Earrings",
    category: "earrings",
    price: 26000,
    description:
      "Perfectly round freshwater pearls set on slim gold posts. The everyday stud, made properly — and the pair we reach for most.",
    details: [
      "18k hallmarked yellow gold",
      "8mm freshwater pearls",
      "Butterfly backs",
      "Sold as a pair",
    ],
    materials: "18k hallmarked gold · Freshwater pearl",
    image: jewelleryImage("earringsIndian"),
    gallery: [
      galleryImage("earringsIndian", "Front", "Moti Pearl Stud Earrings — front view"),
      galleryImage("earringsJhumka", "Alternate view", "Moti Pearl Stud Earrings — the pearl posts"),
      galleryImage("earringsKemp", "Detail", "Moti Pearl Stud Earrings — the gold setting"),
      galleryImage("brideHappy", "Styled", "Moti Pearl Stud Earrings — worn as a pair"),
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "chandbali-diamond-drops",
    name: "Chandbali Diamond Drops",
    category: "earrings",
    price: 98000,
    description:
      "A crescent chandbali with graduated stones falling in a soft line from a hidden hinge, moving with you. An evening earring that never feels heavy.",
    details: [
      "18k hallmarked white gold",
      "0.75ct total diamond weight",
      "42mm drop",
      "Post and butterfly fitting",
    ],
    materials: "18k hallmarked white gold · Lab-grown diamond",
    image: jewelleryImage("earringsChandbali"),
    gallery: [
      galleryImage("earringsChandbali", "Front", "Chandbali Diamond Drops — front view"),
      galleryImage("earringsKemp", "Alternate view", "Chandbali Diamond Drops — the crescent drops"),
      galleryImage("earringsIndian", "Detail", "Chandbali Diamond Drops — the graduated stones"),
      galleryImage("bridePortrait", "Styled", "Chandbali Diamond Drops — worn for the evening"),
    ],
    featured: true,
  },
  {
    slug: "jhumka-earrings",
    name: "Jhumka Earrings",
    category: "earrings",
    price: 22500,
    description:
      "Handmade jhumkas with delicate gold bells that catch the light as you move. Lightweight enough for a long wedding, beautiful enough for everything else.",
    details: [
      "22k BIS-hallmarked gold",
      "22mm dome with tiny bells",
      "Hinged snap closure",
      "Sold as a pair",
    ],
    materials: "22k BIS-hallmarked gold",
    image: jewelleryImage("earringsJhumka"),
    gallery: [
      galleryImage("earringsJhumka", "Front", "Jhumka Earrings — front view"),
      galleryImage("earringsKemp", "Alternate view", "Jhumka Earrings — the bell dome"),
      galleryImage("earringsIndian", "Detail", "Jhumka Earrings — the tiny hanging bells"),
      galleryImage("brideHappy", "Styled", "Jhumka Earrings — worn for a wedding"),
    ],
    badge: "New",
    featured: true,
  },
  {
    slug: "kiran-ear-cuff",
    name: "Kiran Ear Cuff",
    category: "earrings",
    price: 16500,
    description:
      "A sculpted cuff that curves around the ear without a piercing. Wear it high on the helix for a quiet line of gold, or stack it with studs.",
    details: [
      "18k hallmarked yellow gold",
      "9mm opening, adjustable",
      "No piercing required",
      "Sold singly",
    ],
    materials: "18k hallmarked gold",
    image: jewelleryImage("earringsKemp"),
    gallery: [
      galleryImage("earringsKemp", "Front", "Kiran Ear Cuff — front view"),
      galleryImage("earringsIndian", "Alternate view", "Kiran Ear Cuff — the curved cuff"),
      galleryImage("earringsJhumka", "Detail", "Kiran Ear Cuff — the opening and fit"),
      galleryImage("jewelleryDesigning", "At the bench", "Kiran Ear Cuff — being shaped at the bench"),
    ],
  },
  {
    slug: "naya-tennis-bracelet",
    name: "Naya Tennis Bracelet",
    category: "bracelets",
    price: 142000,
    compareAt: 155000,
    description:
      "A continuous line of claw-set diamonds on a fluid gold frame. The clasp is integrated so the line stays unbroken around the wrist.",
    details: [
      "18k hallmarked white gold",
      "2.0ct total diamond weight",
      "17cm length, 3mm width",
      "Double-lock box clasp",
    ],
    materials: "18k hallmarked white gold · Lab-grown diamond",
    image: jewelleryImage("braceletMet23"),
    gallery: [
      galleryImage("braceletMet23", "Front", "Naya Tennis Bracelet — front view"),
      galleryImage("braceletMet27", "Alternate view", "Naya Tennis Bracelet — the claw-set line"),
      galleryImage("braceletMughal", "Detail", "Naya Tennis Bracelet — the integrated clasp"),
      galleryImage("bridalGold", "Styled", "Naya Tennis Bracelet — worn on the wrist"),
    ],
    featured: true,
  },
  {
    slug: "gota-gold-bangle",
    name: "Gota Gold Bangle",
    category: "bracelets",
    price: 46000,
    description:
      "Hand-woven gold strands form a supple bangle that adjusts to the wrist. A sculptural piece with no visible clasp — made to be worn in stacks.",
    details: [
      "18k gold vermeil on 925 sterling silver",
      "Open bangle, adjustable fit",
      "14mm width",
      "Hand-woven in the Jaipur atelier",
    ],
    materials: "18k gold vermeil · 925 sterling silver",
    image: jewelleryImage("bangles916"),
    gallery: [
      galleryImage("bangles916", "Front", "Gota Gold Bangle — front view"),
      galleryImage("kadaSapphire", "Alternate view", "Gota Gold Bangle — the woven strands"),
      galleryImage("braceletMughal", "Detail", "Gota Gold Bangle — the open adjustable fit"),
      galleryImage("bridalGold", "Styled", "Gota Gold Bangle — stacked for a wedding"),
    ],
    badge: "New",
  },
  {
    slug: "nazar-charm-bracelet",
    name: "Nazar Charm Bracelet",
    category: "bracelets",
    price: 34000,
    description:
      "A fine cable bracelet with a single hand-engraved nazar charm, made to grow with you. Add charms as the years go on.",
    details: [
      "18k hallmarked yellow gold",
      "16cm chain with 2cm extender",
      "One engraved nazar charm included",
      "Additional charms sold separately",
    ],
    materials: "18k hallmarked yellow gold",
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

export const shippingThreshold = 75000;
export const shippingFee = 250;
