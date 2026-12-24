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
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Chandbali_Earrings.jpg/960px-Chandbali_Earrings.jpg",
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
  earringsButterfly:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Butterfly_Jhumka_Earrings.jpg/960px-Butterfly_Jhumka_Earrings.jpg",
  earringsRingJhumka:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Ring-Type_Jhumka_Earrings.jpg/960px-Ring-Type_Jhumka_Earrings.jpg",
  earringsBlack:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Black_Jhumka_Earrings.jpg/960px-Black_Jhumka_Earrings.jpg",
  earringsMarket:
    "https://pd.w.org/2025/10/71468eb73fe3b7a59.80745187-1536x2048.jpg",
  banglesGold:
    "https://upload.wikimedia.org/wikipedia/commons/b/b0/Golden_Plated_Bangle_remind_PS.jpg",
  banglesColor:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Bangels.jpg/960px-Bangels.jpg",
  banglesBangalore:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Bangalore_bangles.jpg/960px-Bangalore_bangles.jpg",
  bangleWrist:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Bangle_on_the_wrist.jpg/960px-Bangle_on_the_wrist.jpg",
  necklaceMarket:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Ethnic_Necklaces_-_Saturday_Haat_-_Sonajhuri_-_Birbhum_2014-06-28_5277.JPG/960px-Ethnic_Necklaces_-_Saturday_Haat_-_Sonajhuri_-_Birbhum_2014-06-28_5277.JPG",
  necklaceWedding:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Jewelry_for_Indian_Wedding.jpg/960px-Jewelry_for_Indian_Wedding.jpg",
  necklaceBazaar:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/An_array_of_jewellery_being_sold_at_Rishikesh.jpg/960px-An_array_of_jewellery_being_sold_at_Rishikesh.jpg",
  modelRingHands:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Happy_Rainbow_Love_Hand_With_Costume_Jewelry_free_creative_commons_%284001180062%29.jpg/1280px-Happy_Rainbow_Love_Hand_With_Costume_Jewelry_free_creative_commons_%284001180062%29.jpg",
  modelRingWoman:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Ring_becomes_a_fashion_accessory.jpg/1280px-Ring_becomes_a_fashion_accessory.jpg",
  modelMehndiHands:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Mehndi_hands.jpg/1280px-Mehndi_hands.jpg",
  modelRingMarried:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/A_married_woman_with_a_ring_on_finger.jpg/1280px-A_married_woman_with_a_ring_on_finger.jpg",
  modelBrideRajput:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Rajput_bride.jpg/1280px-Rajput_bride.jpg",
  modelBrideNamaskaram:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Bride_offering_her_respects_to_God_through_a_traditional_gesture_known_as_Namaskaram_%2801%29-1.jpg/1280px-Bride_offering_her_respects_to_God_through_a_traditional_gesture_known_as_Namaskaram_%2801%29-1.jpg",
  modelScarfBangles:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Woman_with_a_scarf_and_bangles%2C_Rajasthan_%286358519671%29.jpg/1280px-Woman_with_a_scarf_and_bangles%2C_Rajasthan_%286358519671%29.jpg",
  modelKangan:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Kangan_-_the_Ceremonial_bangle.jpg/1280px-Kangan_-_the_Ceremonial_bangle.jpg",
  modelDancerPratibha:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Bharatanatyam_dance_perforamance_by_pratibha_kini.jpg/1280px-Bharatanatyam_dance_perforamance_by_pratibha_kini.jpg",
  modelDancerAmrutha:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Bharatanatyam_dancer_amrutha_naresh_rao_1.jpg/1280px-Bharatanatyam_dancer_amrutha_naresh_rao_1.jpg",
  modelDancerMunnar:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Bharatanatyam_dancer_munnar.jpg/1280px-Bharatanatyam_dancer_munnar.jpg",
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
    image: jewelleryImage("necklaceWedding"),
  },
  {
    id: "earrings",
    name: "Earrings",
    description: "Jhumkas, chandbalis and lightweight everyday studs.",
    image: jewelleryImage("earringsButterfly"),
  },
  {
    id: "bracelets",
    name: "Bracelets",
    description: "Tennis bracelets, woven bangles and charm bracelets.",
    image: jewelleryImage("banglesGold"),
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
    image: jewelleryImage("modelRingHands"),
    gallery: [
      galleryImage("modelRingHands", "On model", "Meera Halo Solitaire Ring — worn on the hand"),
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
    image: jewelleryImage("modelRingWoman"),
    gallery: [
      galleryImage("modelRingWoman", "On model", "Ananya Crystal Band — worn on the hand"),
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
    image: jewelleryImage("modelMehndiHands"),
    gallery: [
      galleryImage("modelMehndiHands", "On model", "Gulabi Pink Stone Ring — worn on the hand"),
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
    image: jewelleryImage("modelRingMarried"),
    gallery: [
      galleryImage("modelRingMarried", "On model", "Rani Engraved Signet Ring — worn on the hand"),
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
    image: jewelleryImage("bridePortrait"),
    gallery: [
      galleryImage("bridePortrait", "On model", "Lakshmi Kundan Pendant Set — worn with a bridal look"),
      galleryImage("necklaceKundan", "Front", "Lakshmi Kundan Pendant Set — front view"),
      galleryImage("necklaceWedding", "Alternate view", "Lakshmi Kundan Pendant Set — the kundan setting"),
      galleryImage("necklaceMarket", "Styling detail", "Lakshmi Kundan Pendant Set — layered with other pieces"),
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
    image: jewelleryImage("brideHappy"),
    gallery: [
      galleryImage("brideHappy", "On model", "Moti Pearl Drop Necklace — worn on the neck"),
      galleryImage("necklaceHansli", "Front", "Moti Pearl Drop Necklace — front view"),
      galleryImage("necklaceBazaar", "Alternate view", "Moti Pearl Drop Necklace — the pearl drop"),
      galleryImage("necklaceMarket", "Styling detail", "Moti Pearl Drop Necklace — the gold-tone chain"),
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
    image: jewelleryImage("modelBrideNamaskaram"),
    gallery: [
      galleryImage("modelBrideNamaskaram", "On model", "Sanjh Temple Necklace — worn with a traditional look"),
      galleryImage("templeJewellery", "Front", "Sanjh Temple Necklace — front view"),
      galleryImage("necklaceMarket", "Alternate view", "Sanjh Temple Necklace — the chased motifs"),
      galleryImage("necklaceWedding", "Styling detail", "Sanjh Temple Necklace — the antique finish"),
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
    image: jewelleryImage("bridalGold"),
    gallery: [
      galleryImage("bridalGold", "On model", "Aaina Mangalsutra — worn with a bridal look"),
      galleryImage("mangalsutraDiamond", "Front", "Aaina Mangalsutra — front view"),
      galleryImage("mangalsutraClassic", "Alternate view", "Aaina Mangalsutra — the black bead strand"),
      galleryImage("necklaceBazaar", "Styling detail", "Aaina Mangalsutra — worn with other chains"),
      galleryImage("brideHappy", "Styled", "Aaina Mangalsutra — worn on the neck"),
    ],
    badge: "Bestseller",
  },
  {
    slug: "moti-pearl-stud-earrings",
    name: "Moti Pearl Jhumka Earrings",
    category: "earrings",
    price: 499,
    description:
      "A pair of gold-tone jhumkas scattered with faux pearls, finished with delicate bells that catch the light. Traditional enough for a wedding, light enough for every day.",
    details: [
      "18k gold-plated brass",
      "Faux pearl detailing with tiny hanging bells",
      "22mm dome, lightweight for long wear",
      "Secure push-back closure",
    ],
    materials: "18k gold-plated brass · Faux pearl",
    image: jewelleryImage("modelBrideRajput"),
    gallery: [
      galleryImage("modelBrideRajput", "On model", "Moti Pearl Jhumka Earrings — worn with a traditional look"),
      galleryImage("earringsButterfly", "Front", "Moti Pearl Jhumka Earrings — front view"),
      galleryImage("earringsRingJhumka", "Alternate view", "Moti Pearl Jhumka Earrings — the pearl jhumka detail"),
      galleryImage("earringsMarket", "Styled", "Moti Pearl Jhumka Earrings — shown with other jhumkas"),
      galleryImage("earringsKemp", "Detail", "Moti Pearl Jhumka Earrings — the gold-tone setting"),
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
    image: jewelleryImage("modelDancerAmrutha"),
    gallery: [
      galleryImage("modelDancerAmrutha", "On model", "Chandbali Crystal Drops — worn by a classical dancer"),
      galleryImage("earringsChandbali", "Front", "Chandbali Crystal Drops — front view"),
      galleryImage("earringsBlack", "Alternate view", "Chandbali Crystal Drops — the crescent drops"),
      galleryImage("earringsMarket", "Styled", "Chandbali Crystal Drops — shown with other earrings"),
      galleryImage("earringsKemp", "Detail", "Chandbali Crystal Drops — the crystal stones"),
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
    image: jewelleryImage("modelDancerPratibha"),
    gallery: [
      galleryImage("modelDancerPratibha", "On model", "Meenakari Jhumka Earrings — worn by a classical dancer"),
      galleryImage("earringsRingJhumka", "Front", "Meenakari Jhumka Earrings — front view"),
      galleryImage("earringsBlack", "Alternate view", "Meenakari Jhumka Earrings — the bell dome"),
      galleryImage("earringsMarket", "Styled", "Meenakari Jhumka Earrings — shown with other jhumkas"),
      galleryImage("earringsButterfly", "Detail", "Meenakari Jhumka Earrings — the tiny hanging bells"),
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
    image: jewelleryImage("modelDancerMunnar"),
    gallery: [
      galleryImage("modelDancerMunnar", "On model", "Kiran Gold Ear Cuff — worn by a classical dancer"),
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
    image: jewelleryImage("bangleWrist"),
    gallery: [
      galleryImage("bangleWrist", "On model", "Naya Crystal Tennis Bracelet — worn on the wrist"),
      galleryImage("braceletMet23", "Front", "Naya Crystal Tennis Bracelet — front view"),
      galleryImage("braceletMet27", "Alternate view", "Naya Crystal Tennis Bracelet — the crystal line"),
      galleryImage("braceletMughal", "Detail", "Naya Crystal Tennis Bracelet — the secure clasp"),
      galleryImage("bangleWrist", "Styled", "Naya Crystal Tennis Bracelet — worn on the wrist"),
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
    image: jewelleryImage("modelKangan"),
    gallery: [
      galleryImage("modelKangan", "On model", "Gota Woven Gold Bangle — ceremonial bangle styling"),
      galleryImage("banglesGold", "Front", "Gota Woven Gold Bangle — front view"),
      galleryImage("banglesColor", "Alternate view", "Gota Woven Gold Bangle — the woven strands"),
      galleryImage("bangleWrist", "Styled", "Gota Woven Gold Bangle — stacked on the wrist"),
      galleryImage("banglesBangalore", "Detail", "Gota Woven Gold Bangle — the open adjustable fit"),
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
    image: jewelleryImage("modelScarfBangles"),
    gallery: [
      galleryImage("modelScarfBangles", "On model", "Nazar Charm Bracelet — worn with a stack of bangles"),
      galleryImage("braceletMet27", "Front", "Nazar Charm Bracelet — front view"),
      galleryImage("bangleWrist", "Alternate view", "Nazar Charm Bracelet — the fine cable chain"),
      galleryImage("banglesColor", "Detail", "Nazar Charm Bracelet — the engraved nazar charm"),
      galleryImage("banglesGold", "Styled", "Nazar Charm Bracelet — worn on the wrist"),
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
