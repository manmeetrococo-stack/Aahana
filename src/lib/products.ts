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
    description: "Solitaires, bands and signets set by hand.",
    image: imageUrl("1605100804763-247f67b3557e", 900),
  },
  {
    id: "necklaces",
    name: "Necklaces",
    description: "Pendants and chains made to layer.",
    image: imageUrl("1611591437281-460bfbe1220a", 900),
  },
  {
    id: "earrings",
    name: "Earrings",
    description: "From quiet studs to evening drops.",
    image: imageUrl("1573408301185-9146fe634ad0", 900),
  },
  {
    id: "bracelets",
    name: "Bracelets",
    description: "Tennis lines and sculpted gold cuffs.",
    image: imageUrl("1611652022419-a9419f74343d", 900),
  },
];

const ringSizes = ["5", "6", "7", "8", "9"];

export const products: Product[] = [
  {
    slug: "solitaire-halo-ring",
    name: "Solitaire Halo Ring",
    category: "rings",
    price: 1280,
    compareAt: 1450,
    description:
      "A brilliant round centre stone framed by a delicate halo of pavé diamonds, set in recycled 18k gold. The band is tapered by hand so it sits close to the finger.",
    details: [
      "18k recycled yellow gold",
      "0.65ct lab-grown centre stone, G colour, VS clarity",
      "1.6mm tapered band",
      "Hand-finished in our atelier",
    ],
    materials: "18k recycled gold · Lab-grown diamond",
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
    slug: "etoile-diamond-band",
    name: "Étoile Diamond Band",
    category: "rings",
    price: 890,
    description:
      "A slender eternity band scattered with star-set diamonds, designed to be worn alone or stacked. Each stone is chosen for its fire before setting.",
    details: [
      "18k recycled white gold",
      "0.42ct total diamond weight",
      "2mm band, star-set stones",
      "Available in five sizes",
    ],
    materials: "18k recycled white gold · Lab-grown diamond",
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
    slug: "fleur-sapphire-ring",
    name: "Fleur Sapphire Ring",
    category: "rings",
    price: 1650,
    description:
      "A cushion-cut sapphire held by four sculpted claws, with a hidden diamond set into the gallery. Made to order in our Paris atelier.",
    details: [
      "18k recycled yellow gold",
      "1.1ct lab-grown sapphire",
      "Hidden 0.03ct diamond in the gallery",
      "Made to order in 3 weeks",
    ],
    materials: "18k recycled gold · Lab-grown sapphire",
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
    slug: "aurelie-signet-ring",
    name: "Aurélie Signet Ring",
    category: "rings",
    price: 420,
    description:
      "A softly domed signet with a hand-engraved border. Substantial enough to wear every day, refined enough for evening.",
    details: [
      "18k recycled yellow gold",
      "Hand-engraved border",
      "12mm face, comfort-fit band",
      "Complimentary engraving available",
    ],
    materials: "18k recycled yellow gold",
    image: imageUrl("1617038220319-276d3cfab638"),
    gallery: [
      imageUrl("1617038220319-276d3cfab638"),
      imageUrl("1603974372039-adc49044b6bd"),
    ],
    sizes: ringSizes,
  },
  {
    slug: "petite-lumiere-pendant",
    name: "Petite Lumière Pendant",
    category: "necklaces",
    price: 640,
    description:
      "A single brilliant stone on a fine cable chain, set in a whisper-thin bezel that seems to float. Made to be layered or worn alone.",
    details: [
      "18k recycled yellow gold",
      "0.25ct lab-grown diamond",
      "45cm chain with 2cm extender",
      "Spring-ring clasp",
    ],
    materials: "18k recycled gold · Lab-grown diamond",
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
    slug: "pearl-drop-necklace",
    name: "Pearl Drop Necklace",
    category: "necklaces",
    price: 720,
    description:
      "A freshwater pearl suspended from a fine gold chain, with a hand-set diamond cap. Pearls are matched by hand for lustre and shape.",
    details: [
      "18k recycled yellow gold",
      "9mm freshwater pearl",
      "0.05ct diamond cap",
      "42cm chain",
    ],
    materials: "18k recycled gold · Freshwater pearl",
    image: imageUrl("1602173574767-37ac01994b2a"),
    gallery: [
      imageUrl("1602173574767-37ac01994b2a"),
      imageUrl("1515562141207-7a88fb7ce338"),
    ],
    featured: true,
  },
  {
    slug: "eternelle-chain",
    name: "Éternelle Chain",
    category: "necklaces",
    price: 380,
    description:
      "A polished herringbone chain that catches the light from every angle. Wear it solo or layered with a pendant.",
    details: [
      "18k gold vermeil on recycled silver",
      "3mm herringbone links",
      "50cm length",
      "Lobster clasp",
    ],
    materials: "18k gold vermeil · Recycled silver",
    image: imageUrl("1515562141207-7a88fb7ce338"),
    gallery: [
      imageUrl("1515562141207-7a88fb7ce338"),
      imageUrl("1602173574767-37ac01994b2a"),
    ],
    badge: "New",
  },
  {
    slug: "orion-pendant",
    name: "Orion Pendant",
    category: "necklaces",
    price: 540,
    description:
      "A flat gold disc engraved with a subtle star map, hung from a rolo chain. A quiet piece with a personal edge.",
    details: [
      "18k recycled yellow gold",
      "18mm engraved disc",
      "48cm rolo chain",
      "Hand-engraved in the atelier",
    ],
    materials: "18k recycled yellow gold",
    image: imageUrl("1599459183200-59c7687a0275"),
    gallery: [
      imageUrl("1599459183200-59c7687a0275"),
      imageUrl("1611591437281-460bfbe1220a"),
    ],
  },
  {
    slug: "pearl-stud-earrings",
    name: "Pearl Stud Earrings",
    category: "earrings",
    price: 340,
    description:
      "Perfectly round freshwater pearls set on slim gold posts. The everyday stud, made properly.",
    details: [
      "18k recycled yellow gold",
      "8mm freshwater pearls",
      "Butterfly backs",
      "Sold as a pair",
    ],
    materials: "18k recycled gold · Freshwater pearl",
    image: imageUrl("1573408301185-9146fe634ad0"),
    gallery: [
      imageUrl("1573408301185-9146fe634ad0"),
      imageUrl("1610694955371-d4a3e0ce4b52"),
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "cascading-diamond-drops",
    name: "Cascading Diamond Drops",
    category: "earrings",
    price: 1120,
    description:
      "Three graduated stones fall in a soft line from a hidden hinge, moving with you. An evening earring that never feels heavy.",
    details: [
      "18k recycled white gold",
      "0.75ct total diamond weight",
      "42mm drop",
      "Post and butterfly fitting",
    ],
    materials: "18k recycled white gold · Lab-grown diamond",
    image: imageUrl("1627293509201-cd0c780043e6"),
    gallery: [
      imageUrl("1627293509201-cd0c780043e6"),
      imageUrl("1611085583191-a3b181a88401"),
    ],
    featured: true,
  },
  {
    slug: "gold-hoop-earrings",
    name: "Gold Hoop Earrings",
    category: "earrings",
    price: 260,
    description:
      "A lightweight hoop with a softly rounded profile and a secure hinge. The pair you reach for without thinking.",
    details: [
      "18k gold vermeil on recycled silver",
      "22mm diameter, 2mm profile",
      "Hinged snap closure",
      "Sold as a pair",
    ],
    materials: "18k gold vermeil · Recycled silver",
    image: imageUrl("1611085583191-a3b181a88401"),
    gallery: [
      imageUrl("1611085583191-a3b181a88401"),
      imageUrl("1573408301185-9146fe634ad0"),
    ],
    badge: "New",
  },
  {
    slug: "celeste-ear-cuff",
    name: "Céleste Ear Cuff",
    category: "earrings",
    price: 210,
    description:
      "A sculpted cuff that curves around the ear without a piercing. Wear it high on the helix for a quiet line of gold.",
    details: [
      "18k recycled yellow gold",
      "9mm opening, adjustable",
      "No piercing required",
      "Sold singly",
    ],
    materials: "18k recycled yellow gold",
    image: imageUrl("1610694955371-d4a3e0ce4b52"),
    gallery: [
      imageUrl("1610694955371-d4a3e0ce4b52"),
      imageUrl("1617038220319-276d3cfab638"),
    ],
  },
  {
    slug: "tennis-bracelet",
    name: "Tennis Bracelet",
    category: "bracelets",
    price: 1450,
    compareAt: 1600,
    description:
      "A continuous line of claw-set diamonds on a fluid gold frame. The clasp is integrated so the line stays unbroken.",
    details: [
      "18k recycled white gold",
      "2.0ct total diamond weight",
      "17cm length, 3mm width",
      "Double-lock box clasp",
    ],
    materials: "18k recycled white gold · Lab-grown diamond",
    image: imageUrl("1611652022419-a9419f74343d"),
    gallery: [
      imageUrl("1611652022419-a9419f74343d"),
      imageUrl("1619119069152-a2b331eb392a"),
      imageUrl("1596944924616-7b38e7cfac36"),
    ],
    featured: true,
  },
  {
    slug: "woven-gold-cuff",
    name: "Woven Gold Cuff",
    category: "bracelets",
    price: 580,
    description:
      "Hand-woven gold strands form a supple cuff that adjusts to the wrist. A sculptural piece with no visible clasp.",
    details: [
      "18k gold vermeil on recycled silver",
      "Open cuff, adjustable fit",
      "14mm width",
      "Hand-woven in the atelier",
    ],
    materials: "18k gold vermeil · Recycled silver",
    image: imageUrl("1603974372039-adc49044b6bd"),
    gallery: [
      imageUrl("1603974372039-adc49044b6bd"),
      imageUrl("1598560917505-59a3ad559071"),
    ],
    badge: "New",
  },
  {
    slug: "charm-bracelet",
    name: "Charm Bracelet",
    category: "bracelets",
    price: 450,
    description:
      "A fine cable bracelet with a single engraved charm, made to grow with you. Add charms as the years go on.",
    details: [
      "18k recycled yellow gold",
      "16cm chain with 2cm extender",
      "One engraved charm included",
      "Additional charms sold separately",
    ],
    materials: "18k recycled yellow gold",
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
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export const shippingThreshold = 150;
export const shippingFee = 12;
