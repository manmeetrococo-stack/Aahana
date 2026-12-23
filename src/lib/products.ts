export type CategoryId = "rings" | "necklaces" | "earrings" | "bracelets";

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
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
  gallery: string[];
  badge?: "New" | "Bestseller" | "Limited";
  featured?: boolean;
  sizes?: string[];
};

export function imageUrl(id: string, width = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const categories: Category[] = [
  {
    id: "rings",
    name: "Rings",
    description: "Solitaires, kundan bands and signets set by hand.",
    image: imageUrl("1605100804763-247f67b3557e", 900),
  },
  {
    id: "necklaces",
    name: "Necklaces",
    description: "Mangalsutra, temple chains and pendants to layer.",
    image: imageUrl("1611591437281-460bfbe1220a", 900),
  },
  {
    id: "earrings",
    name: "Earrings",
    description: "Jhumkas, chandbali and quiet everyday studs.",
    image: imageUrl("1573408301185-9146fe634ad0", 900),
  },
  {
    id: "bracelets",
    name: "Bracelets",
    description: "Tennis lines, gold bangles and charm bracelets.",
    image: imageUrl("1611652022419-a9419f74343d", 900),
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
    image: imageUrl("1605100804763-247f67b3557e"),
    gallery: [
      imageUrl("1605100804763-247f67b3557e"),
      imageUrl("1599643478518-a784e5dc4c8f"),
      imageUrl("1620656798579-1984d9e87df7"),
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
    image: imageUrl("1599643478518-a784e5dc4c8f"),
    gallery: [
      imageUrl("1599643478518-a784e5dc4c8f"),
      imageUrl("1605100804763-247f67b3557e"),
      imageUrl("1535632066927-ab7c9ab60908"),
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
    image: imageUrl("1620656798579-1984d9e87df7"),
    gallery: [
      imageUrl("1620656798579-1984d9e87df7"),
      imageUrl("1603974372039-adc49044b6bd"),
      imageUrl("1535632066927-ab7c9ab60908"),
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
    image: imageUrl("1617038220319-276d3cfab638"),
    gallery: [
      imageUrl("1617038220319-276d3cfab638"),
      imageUrl("1603974372039-adc49044b6bd"),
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
    image: imageUrl("1611591437281-460bfbe1220a"),
    gallery: [
      imageUrl("1611591437281-460bfbe1220a"),
      imageUrl("1599459183200-59c7687a0275"),
      imageUrl("1515562141207-7a88fb7ce338"),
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
    image: imageUrl("1602173574767-37ac01994b2a"),
    gallery: [
      imageUrl("1602173574767-37ac01994b2a"),
      imageUrl("1515562141207-7a88fb7ce338"),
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
    image: imageUrl("1515562141207-7a88fb7ce338"),
    gallery: [
      imageUrl("1515562141207-7a88fb7ce338"),
      imageUrl("1602173574767-37ac01994b2a"),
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
    image: imageUrl("1599459183200-59c7687a0275"),
    gallery: [
      imageUrl("1599459183200-59c7687a0275"),
      imageUrl("1611591437281-460bfbe1220a"),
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
    image: imageUrl("1573408301185-9146fe634ad0"),
    gallery: [
      imageUrl("1573408301185-9146fe634ad0"),
      imageUrl("1610694955371-d4a3e0ce4b52"),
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
    image: imageUrl("1627293509201-cd0c780043e6"),
    gallery: [
      imageUrl("1627293509201-cd0c780043e6"),
      imageUrl("1611085583191-a3b181a88401"),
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
    image: imageUrl("1611085583191-a3b181a88401"),
    gallery: [
      imageUrl("1611085583191-a3b181a88401"),
      imageUrl("1573408301185-9146fe634ad0"),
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
    image: imageUrl("1610694955371-d4a3e0ce4b52"),
    gallery: [
      imageUrl("1610694955371-d4a3e0ce4b52"),
      imageUrl("1617038220319-276d3cfab638"),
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
    image: imageUrl("1611652022419-a9419f74343d"),
    gallery: [
      imageUrl("1611652022419-a9419f74343d"),
      imageUrl("1619119069152-a2b331eb392a"),
      imageUrl("1596944924616-7b38e7cfac36"),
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
    image: imageUrl("1603974372039-adc49044b6bd"),
    gallery: [
      imageUrl("1603974372039-adc49044b6bd"),
      imageUrl("1598560917505-59a3ad559071"),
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
    image: imageUrl("1598560917505-59a3ad559071"),
    gallery: [
      imageUrl("1598560917505-59a3ad559071"),
      imageUrl("1611652022419-a9419f74343d"),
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
