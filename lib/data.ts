export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
  megaMenu?: MegaMenuColumn[];
}

export type ProductGroup =
  | "edible-mineral"
  | "lamps-decor"
  | "wellness-spa"
  | "livestock-oem";

export interface ProductItem {
  slug: string;
  categoryKey: string;
  group: ProductGroup;
  groupLabel: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  alt: string;
  gallery?: string[];
  applications: string[];
  packagingOptions: string[];
  grades: string[];
}

export const PRODUCT_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "Edible & Mineral Salts",
    items: [
      { label: "Rock Salt", href: "/products?category=rock-salt" },
      { label: "Light Pink Salt", href: "/products?category=light-pink-salt" },
      { label: "Dark Pink Salt Granules", href: "/products?category=dark-pink-granules" },
      { label: "Dark Pink Salt Fine", href: "/products?category=dark-pink-fine" },
      { label: "White Crystal Granules", href: "/products?category=white-crystal-granules" },
      { label: "Black Color Salt", href: "/products?category=black-salt" },
      { label: "Black Salt Fine (25 Mesh)", href: "/products?category=black-salt-fine" },
      { label: "Natural Table Salt Grind", href: "/products?category=natural-table-salt-grind" },
      { label: "Salt Cooking Slabs", href: "/products?category=cooking-slabs" },
      { label: "Natural Salt Slab", href: "/products?category=salt-slab" },
      { label: "Natural Salt Tile", href: "/products?category=natural-salt-tile" },
      { label: "Black Salt (25 Mesh)", href: "/products?category=black-salt-25-mesh" },
      { label: "Himalayan Rock Salt Dark Pink (25/30 Mesh)", href: "/products?category=dark-pink-25-30-mesh" },
    ],
  },
  {
    heading: "Salt Lamps & Décor",
    items: [
      { label: "Christmas Tree Salt Lamp", href: "/products?category=christmas-tree-lamp" },
      { label: "Mushroom Salt Lamps", href: "/products?category=mushroom-lamp" },
      { label: "Salt Lamps (Animals Crafted)", href: "/products?category=animal-lamps" },
      { label: "Salt Lamp Bowl", href: "/products?category=lamp-bowl" },
      { label: "Crafted Candle Holders", href: "/products?category=candle-holders" },
      { label: "Salt Natural T-Light", href: "/products?category=salt-t-light" },
      { label: "Crafted Salt Oil Burners", href: "/products?category=salt-oil-burners" },
    ],
  },
  {
    heading: "Wellness, Spa & Livestock",
    items: [
      { label: "Natural Bath Salt Chunks", href: "/products?category=bath-salt" },
      { label: "Salt Ball", href: "/products?category=salt-ball" },
      { label: "Salt Crystal (Bean & Egg Size)", href: "/products?category=salt-crystal-bean-egg" },
      { label: "Salt Massage", href: "/products?category=salt-massage" },
      { label: "Animal Salt Licks Products", href: "/products?category=animal-licks" },
    ],
  },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Products",
    href: "/products",
    megaMenu: PRODUCT_MEGA_MENU,
  },
  { label: "Salt Mines", href: "/salt-mines" },
  { label: "Medical Benefits", href: "/medical-benefits" },
  { label: "Contact Us", href: "/contact" },
];

export const HERO_TRUST_ITEMS = [
  { label: "Premium Quality", icon: "gem" as const },
  { label: "Worldwide Export", icon: "globe" as const },
  { label: "100% Natural", icon: "leaf" as const },
  { label: "Trusted Partner", icon: "handshake" as const },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Direct Mine Access",
    description: "Sourced directly from Khewra Salt Mines for consistent purity and supply.",
  },
  {
    title: "Global Export Network",
    description: "Containerized bulk and retail shipments to international B2B partners.",
  },
  {
    title: "Custom Packaging",
    description: "Flexible food-grade pouches, jars, grinders, and bulk totes tailored to your market.",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "himalayan-rock-salt",
    categoryKey: "rock-salt",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Himalayan Rock Salt Dark Pink (Raw)",
    shortDescription: "Natural and unrefined salt in its purest form.",
    fullDescription:
      "Hand-selected dark pink Himalayan rock salt crystals mined from ancient marine deposits in the Salt Range. Available in 2–5 mm coarse, 20–50 mesh fine, and raw boulders.",
    image: "/images/himalayan-rock-salt-dark-pink-raw.jpg",
    alt: "Raw dark pink Himalayan rock salt crystals",
    applications: ["Culinary seasoning", "Grinder refills", "Food manufacturing"],
    packagingOptions: ["25 kg PP/Kraft bags", "500 g – 1 kg retail pouches", "1 MT jumbo totes"],
    grades: ["Fine (20–50 mesh)", "Coarse (2–5 mm)", "Raw Lumps (2–5 cm)"],
  },
  {
    slug: "light-pink-salt",
    categoryKey: "light-pink-salt",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Light Pink Salt",
    shortDescription: "Delicate light-pink Himalayan salt crystals for culinary use.",
    fullDescription:
      "Naturally light-pink Himalayan salt harvested from pure Khewra seams, offering a clean mineral profile for everyday cooking, foodservice, and retail grinders.",
    image: "/images/light-pink-salt.jpg",
    alt: "Light pink Himalayan salt crystals",
    applications: ["Culinary seasoning", "Grinder refills", "Retail spice lines"],
    packagingOptions: ["25 kg PP/Kraft bags", "500 g – 1 kg retail pouches", "1 MT jumbo totes"],
    grades: ["Fine (20–50 mesh)", "Granules (2–5 mm)", "Raw Chunks"],
  },
  {
    slug: "white-crystal-granules",
    categoryKey: "white-crystal-granules",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "White Crystal Granules",
    shortDescription: "Translucent white Himalayan salt granules for grinders & industry.",
    fullDescription:
      "Clean, translucent white Himalayan salt granules sieved to uniform coarse sizes for tabletop grinders, brine preparation, and specialty food manufacturing.",
    image: "/images/white-crystal-granules.jpg",
    alt: "White Himalayan crystal salt granules",
    applications: ["Grinder refills", "Gourmet cooking", "Brine & food processing"],
    packagingOptions: ["25 kg export bags", "Retail pouches", "1 MT jumbo totes"],
    grades: ["2–5 mm Granules", "1–2 mm Medium", "Custom Mesh"],
  },
  {
    slug: "dark-pink-salt-granules",
    categoryKey: "dark-pink-granules",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Dark Pink Salt Granules",
    shortDescription: "Coarse 2–5 mm dark pink Himalayan salt granules.",
    fullDescription:
      "Uniformly sieved dark pink Himalayan rock salt granules ideal for pepper/salt grinders, gourmet food manufacturing, and bulk export packaging.",
    image: "/images/dark-pink-salt-granules.jpg",
    alt: "Dark pink Himalayan salt granules in bulk packaging",
    applications: ["Grinder refills", "Food manufacturing", "Culinary seasoning"],
    packagingOptions: ["25 kg PP/Kraft bags", "500 g – 1 kg retail pouches", "1 MT jumbo totes"],
    grades: ["Coarse (2–5 mm)", "Medium (1–2 mm)", "Custom Sieved Mesh"],
  },
  {
    slug: "dark-pink-salt-fine",
    categoryKey: "dark-pink-fine",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Dark Pink Salt Fine",
    shortDescription: "Finely milled 20–50 mesh dark pink Himalayan salt.",
    fullDescription:
      "Smoothly ground dark pink Himalayan rock salt milled to fine table and food-processing grades for everyday seasoning, bakeries, and private-label shakers.",
    image: "/images/dark-pink-salt-fine.jpg",
    alt: "Fine milled dark pink Himalayan salt pouring from a scoop",
    applications: ["Tabletop shakers", "Bakery & food processing", "Spice blending"],
    packagingOptions: ["25 kg PP/Kraft bags", "500 g – 1 kg retail pouches", "1 MT jumbo totes"],
    grades: ["Extra Fine (30–50 mesh)", "Fine Table Grade (20–50 mesh)", "Custom Mesh"],
  },
  {
    slug: "crystal-white-table-salt",
    categoryKey: "table-salt",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Rock Salt Crystal White (Fine)",
    shortDescription: "Pure, crystal white fine-milled Himalayan salt.",
    fullDescription:
      "Cleanly milled crystal white Himalayan fine rock salt with crisp salinity and high mineral purity for gourmet kitchens, food processing, and bulk export.",
    image: "/images/rock-salt-crystal-white-fine.jpg",
    alt: "Fine crystal white Himalayan rock salt in export sack",
    applications: ["Tabletop seasoning", "Bakery & food service", "Brine preparation"],
    packagingOptions: ["25 kg export bags", "Retail shakers & pouches", "Bulk foodservice tubs"],
    grades: ["30 Mesh Refined", "Extra Fine Table Grade", "Coarse Crystal"],
  },
  {
    slug: "black-color-salt",
    categoryKey: "black-salt",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Rock Salt Grey Color",
    shortDescription: "Distinctive grey mineral rock salt with rich trace elements.",
    fullDescription:
      "Natural grey-toned Himalayan rock salt crystals and granules prized for culinary spice blends, industrial mineral applications, and specialty lamps.",
    image: "/images/rock-salt-grey-color.jpg",
    alt: "Natural grey color Himalayan rock salt crystals",
    applications: ["Spice & masala blends", "Vegan culinary seasoning", "Food processing"],
    packagingOptions: ["25 kg moisture-barrier bags", "Retail pouches", "Bulk drums"],
    grades: ["2–5 mm Granules", "Fine Powder (50 mesh)", "Raw Black Lumps"],
  },
  {
    slug: "black-salt-fine-25-mesh",
    categoryKey: "black-salt-fine",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Black Salt Fine (25 Mesh)",
    shortDescription: "Precision-sieved 25-mesh Himalayan black salt.",
    fullDescription:
      "Finely ground 25-mesh Himalayan black salt (Kala Namak) prized for spice blends, chutneys, vegan culinary formulations, and foodservice seasoning.",
    image: "/images/black-salt-fine-25-mesh.jpg",
    alt: "Fine 25-mesh Himalayan black salt in a bowl",
    applications: ["Spice & masala blends", "Vegan culinary seasoning", "Food processing"],
    packagingOptions: ["25 kg moisture-barrier bags", "500 g – 1 kg retail pouches", "Bulk drums"],
    grades: ["25 Mesh Fine", "50 Mesh Extra Fine", "Custom Sieved Grade"],
  },
  {
    slug: "natural-table-salt-grind",
    categoryKey: "natural-table-salt-grind",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Natural Table Salt Grind",
    shortDescription: "Freshly ground natural Himalayan table salt.",
    fullDescription:
      "Cleanly ground natural Himalayan table salt for everyday culinary seasoning, shakers, and foodservice.",
    image: "/images/natural-table-salt-grind.jpg",
    alt: "Natural Himalayan table salt grind",
    applications: ["Tabletop seasoning", "Culinary cooking", "Foodservice"],
    packagingOptions: ["25 kg export bags", "Retail shakers & pouches", "Bulk foodservice tubs"],
    grades: ["Fine Table Grind", "Extra Fine", "Medium Grind"],
  },
  {
    slug: "natural-salt-slab",
    categoryKey: "salt-slab",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Natural Salt Slab",
    shortDescription: "Solid natural Himalayan salt slabs for grilling & serving.",
    fullDescription:
      "Hand-cut natural Himalayan salt slabs for searing meats and seafood, chilled serving platters, and culinary presentation.",
    image: "/images/natural-salt-slab.jpg",
    alt: "Natural Himalayan pink salt cooking slab",
    applications: ["BBQ & stovetop searing", "Chilled sushi & dessert serving", "Restaurant plating"],
    packagingOptions: ["Shrink-wrapped individual blocks", "Foam-lined export cartons", "Palletized crates"],
    grades: ["8×8×2 in Slab", "12×8×2 in Chef Slab", "Custom Sizes"],
  },
  {
    slug: "salt-cooking-slabs",
    categoryKey: "cooking-slabs",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Salt Cooking Slabs & Natural Slabs",
    shortDescription: "Dense pink salt grilling blocks and culinary platters.",
    fullDescription:
      "Hand-cut, food-safe Himalayan salt cooking slabs and serving tiles that retain high heat for searing seafood, steaks, and vegetables or chilling desserts.",
    image: "/images/salt-cooking-slabs.jpg",
    alt: "Himalayan pink salt cooking slabs and natural salt blocks",
    applications: ["BBQ & stovetop searing", "Chilled sushi & dessert serving", "Salt wall construction"],
    packagingOptions: ["Shrink-wrapped individual blocks", "Foam-lined export cartons", "Palletized crates"],
    grades: ["8×8×2 in Grill Slab", "12×8×2 in Chef Block", "8×4×1 in Wall Tile"],
  },
  {
    slug: "natural-salt-tile",
    categoryKey: "natural-salt-tile",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Natural Salt Tile",
    shortDescription: "Precision-cut Himalayan salt tiles for walls, spas & saunas.",
    fullDescription:
      "Smoothly sawn natural Himalayan salt bricks and wall tiles engineered for halotherapy salt rooms, backlit spa walls, and dry saunas.",
    image: "/images/natural-salt-tile.jpg",
    alt: "Stacked natural pink Himalayan salt tiles",
    applications: ["Halotherapy salt rooms", "Sauna & spa walls", "Architectural interiors"],
    packagingOptions: ["Foam-lined export cartons", "Shrink-wrapped bundles", "Palletized crates"],
    grades: ["8×4×1 in Tile", "8×4×2 in Brick", "Custom Cut Sizes"],
  },
  {
    slug: "salt-lamps-decor",
    categoryKey: "lamp-bowl",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Salt Lamps, Bowls & Candle Holders",
    shortDescription: "Bring warm amber wellness and beauty to any space.",
    fullDescription:
      "Hand-carved natural salt lamps, fire-bowl chunk lamps, and multi-tea-light candle holders fitted on polished wood bases with certified electrical cords.",
    image: "/images/7028658725918ea50cec64b99b0ac7a3.jpg",
    alt: "Glowing hand-carved pink Himalayan salt lamp with candle",
    applications: ["Home & hospitality décor", "Wellness studios", "Retail giftware"],
    packagingOptions: ["Individual color gift boxes", "Master export cartons", "Custom-fitted foam inserts"],
    grades: ["2–3 kg / 3–5 kg / 5–7 kg", "Salt Lamp Bowls", "1–3 Hole Candle Holders"],
  },
  {
    slug: "christmas-tree-salt-lamp",
    categoryKey: "christmas-tree-lamp",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Christmas Tree Salt Lamp",
    shortDescription: "Festive hand-carved Christmas tree Himalayan salt lamp.",
    fullDescription:
      "Artisan-carved Christmas tree shaped Himalayan salt lamp emitting a warm amber glow on a polished wooden base.",
    image: "/images/christmas-tree-salt-lamp.jpg",
    alt: "Christmas tree shaped Himalayan salt lamp",
    applications: ["Seasonal giftware", "Home & living décor", "Retail boutiques"],
    packagingOptions: ["Individual gift boxes", "UL/CE/UK cord options", "Master cartons"],
    grades: ["2–3 kg", "3–5 kg", "Custom Gift Sizes"],
  },
  {
    slug: "mushroom-salt-lamps",
    categoryKey: "mushroom-lamp",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Mushroom Salt Lamps",
    shortDescription: "Hand-lathed mushroom-shaped Himalayan salt lamp.",
    fullDescription:
      "Smoothly carved mushroom-shaped Himalayan salt lamp delivering warm ambient lighting for bedrooms, lounges, and wellness studios.",
    image: "/images/mushroom-salt-lamps.jpg",
    alt: "Mushroom shaped Himalayan salt lamp",
    applications: ["Bedroom night light", "Wellness studios", "Giftware retail"],
    packagingOptions: ["Individual gift boxes", "Protective foam inserts", "Master cartons"],
    grades: ["2–3 kg", "3–5 kg", "Custom Finishes"],
  },
  {
    slug: "salt-lamp-bowl",
    categoryKey: "lamp-bowl",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Salt Lamp Bowl",
    shortDescription: "Fire-bowl Himalayan salt lamp filled with glowing chunks.",
    fullDescription:
      "Hand-carved Himalayan salt bowl filled with natural salt crystal chunks illuminated from within by a warm bulb.",
    image: "/images/salt-lamp-bowl.jpg",
    alt: "Fire-bowl Himalayan salt lamp",
    applications: ["Home & hospitality décor", "Spa ambiance", "Giftware retail"],
    packagingOptions: ["Individual gift boxes", "Protective foam inserts", "Master cartons"],
    grades: ["Standard Fire Bowl", "Large Fire Bowl", "With Bean/Egg Chunks"],
  },
  {
    slug: "crafted-candle-holders",
    categoryKey: "candle-holders",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Crafted Candle Holders",
    shortDescription: "Multi-hole and sculpted Himalayan salt candle holders.",
    fullDescription:
      "Hand-crafted Himalayan salt candle holders in 1-hole, 2-hole, and 3-hole natural crystal designs.",
    image: "/images/crafted-candle-holders.jpg",
    alt: "Crafted Himalayan salt candle holders",
    applications: ["Dining & hospitality", "Spa & yoga studios", "Home décor"],
    packagingOptions: ["Gift boxes", "Master export cartons", "Custom barcoding"],
    grades: ["Single Hole", "Double Hole", "Triple Hole"],
  },
  {
    slug: "crafted-shape-salt-lamps",
    categoryKey: "mushroom-lamp",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Crafted Shape & Animal Salt Lamps",
    shortDescription: "Sculpted mushroom, Christmas tree, globe & animal lamps.",
    fullDescription:
      "Artisan-carved specialty salt lamps in signature shapes—Mushroom, Christmas Tree, Diamond, Flower, Tear-Drop, Football, Globe, and carved animals (Elephant, Dog, Lion).",
    image: "/images/animal-salt-lamp.jpg",
    alt: "Hand-carved Himalayan animal salt lamp",
    applications: ["Boutique giftware", "Children's night lights", "Interior accent lighting"],
    packagingOptions: ["Protective inner boxes", "UL/CE/UK cord options", "Master cartons"],
    grades: ["Mushroom & Christmas Tree", "Diamond, Flower & Globe", "Carved Animal Series"],
  },
  {
    slug: "crafted-salt-oil-burners",
    categoryKey: "salt-oil-burners",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Crafted Salt Oil Burners",
    shortDescription: "Hand-carved Himalayan salt aroma oil diffusers.",
    fullDescription:
      "Artisan-carved Himalayan salt oil burners with removable glass or ceramic aroma dishes, combining warm candlelight with essential oil diffusion.",
    image: "/images/crafted-salt-oil-burners.jpg",
    alt: "Hand-carved Himalayan salt aroma oil burner",
    applications: ["Aromatherapy & spas", "Home fragrance décor", "Giftware retail"],
    packagingOptions: ["Individual gift boxes", "Protective foam inserts", "Master export cartons"],
    grades: ["Natural Raw Finish", "Polished Cylinder", "Custom Carved Designs"],
  },
  {
    slug: "salt-natural-t-light",
    categoryKey: "salt-t-light",
    group: "lamps-decor",
    groupLabel: "Salt Lamps & Décor",
    title: "Salt Natural T-Light",
    shortDescription: "Natural crystal tea-light candle holders.",
    fullDescription:
      "Hand-hollowed natural Himalayan salt tea-light holders that emit a warm amber glow when lit, ideal for hospitality, dining, and wellness spaces.",
    image: "/images/salt-natural-t-light.jpg",
    alt: "Natural Himalayan salt tea-light candle holder",
    applications: ["Hospitality & dining", "Spa ambiance", "Home & gift retail"],
    packagingOptions: ["Single or twin gift packs", "Bulk export cartons", "Custom barcoding"],
    grades: ["Single T-Light", "Twin & Triple Holders", "Heart & Cylinder Shapes"],
  },
  {
    slug: "natural-bath-salt-chunks",
    categoryKey: "bath-salt",
    group: "wellness-spa",
    groupLabel: "Wellness, Spa & Livestock",
    title: "Natural Bath Salt Chunks",
    shortDescription: "Unrefined Himalayan bath salt chunks for mineral soaks.",
    fullDescription:
      "Pure, unrefined Himalayan bath salt chunks rich in natural trace minerals for soothing bath soaks and sole therapy.",
    image: "/images/natural-bath-salt-chunks.jpg",
    alt: "Natural Himalayan bath salt chunks",
    applications: ["Mineral bath soaks", "Sole therapy", "Spa & resort treatments"],
    packagingOptions: ["1 kg – 5 kg spa tubs", "25 kg bulk sacks", "Retail pouches"],
    grades: ["1–3 cm Chunks", "3–5 cm Large Chunks", "Fine Bath Grade"],
  },
  {
    slug: "salt-massage",
    categoryKey: "salt-massage",
    group: "wellness-spa",
    groupLabel: "Wellness, Spa & Livestock",
    title: "Salt Massage",
    shortDescription: "Smooth-polished Himalayan salt massage stones & bars.",
    fullDescription:
      "Hand-shaped, smooth-polished Himalayan salt massage stones and bars for warm or chilled spa therapy.",
    image: "/images/bath-and-spa-salt.jpg",
    alt: "Himalayan salt massage and spa products",
    applications: ["Warm salt stone massage", "Spa & wellness clinics", "Personal care"],
    packagingOptions: ["Velvet pouches & gift boxes", "Bulk spa cartons", "OEM sets"],
    grades: ["Oval Massage Stone", "Heart & Bar Shapes", "Assorted Spa Sets"],
  },
  {
    slug: "salt-ball",
    categoryKey: "salt-ball",
    group: "wellness-spa",
    groupLabel: "Wellness, Spa & Livestock",
    title: "Salt Ball",
    shortDescription: "Smoothly turned Himalayan salt spheres for massage & spa.",
    fullDescription:
      "Hand-lathed spherical Himalayan salt massage balls used warm or chilled in spa therapies, muscle relaxation treatments, and detox rituals.",
    image: "/images/salt-ball.jpg",
    alt: "Smoothly turned Himalayan pink salt massage spheres",
    applications: ["Hot & cold stone massage", "Spa & wellness clinics", "Personal care kits"],
    packagingOptions: ["Velvet pouches & gift boxes", "Bulk spa cartons", "OEM sets"],
    grades: ["50 mm Sphere", "60–70 mm Massage Ball", "Assorted Sets"],
  },
  {
    slug: "salt-crystal-bean-egg",
    categoryKey: "salt-crystal-bean-egg",
    group: "wellness-spa",
    groupLabel: "Wellness, Spa & Livestock",
    title: "Salt Crystal (Bean & Egg Size)",
    shortDescription: "Tumbled bean and egg-sized Himalayan salt crystals.",
    fullDescription:
      "Smoothly tumbled bean-size and egg-size Himalayan salt crystals in pink, grey, and natural tones for fire-bowl lamps, spa bowls, and decorative displays.",
    image: "/images/himalayan-rock-salt-dark-pink-raw.jpg",
    alt: "Natural Himalayan salt crystals in bean and egg sizes",
    applications: ["Fire-bowl lamp refills", "Spa & wellness bowls", "Decorative displays"],
    packagingOptions: ["25 kg sacks", "1 kg – 5 kg retail bags", "Custom OEM packs"],
    grades: ["Bean Size (1–2 cm)", "Egg Size (3–5 cm)", "Pink & Grey Tones"],
  },
  {
    slug: "animal-lick-salt",
    categoryKey: "animal-licks",
    group: "livestock-oem",
    groupLabel: "Wellness, Spa & Livestock",
    title: "Animal Salt Licks Products",
    shortDescription: "Essential trace-mineral nutrition for livestock.",
    fullDescription:
      "Dense, weather-resistant natural Himalayan salt lick blocks and rope-hung cylinders for cattle, horses, sheep, and wildlife.",
    image: "/images/animal-lick-salt-horse.jpg",
    alt: "Horse licking a rope-hung pink Himalayan mineral salt lick block",
    applications: ["Dairy & beef cattle", "Equine nutrition", "Pasture & stable mineral supply"],
    packagingOptions: ["2–3 kg rope-hung blocks", "5 kg & 10 kg blocks", "Palletized export crates"],
    grades: ["Natural Raw Lumps", "Drilled Cylinder Licks", "Compressed Mineral Blocks"],
  },
  {
    slug: "black-salt-25-mesh",
    categoryKey: "black-salt-25-mesh",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Black Salt (25 Mesh)",
    shortDescription: "Finely sieved black salt in 25 mesh, for food seasoning and bulk export packaging.",
    fullDescription:
      "Finely sieved black salt in 25 mesh, for food seasoning and bulk export packaging.",
    image: "/images/black-salt-25-mesh.jpg",
    alt: "Finely sieved 25 mesh black salt for food seasoning and bulk export packaging",
    applications: [],
    packagingOptions: [],
    grades: ["25 Mesh"],
  },
  {
    slug: "dark-pink-25-30-mesh",
    categoryKey: "dark-pink-25-30-mesh",
    group: "edible-mineral",
    groupLabel: "Edible & Mineral Salts",
    title: "Himalayan Rock Salt Dark Pink (25/30 Mesh)",
    shortDescription: "Dark pink Himalayan rock salt in 25/30 mesh, sieved for food and bulk export packaging.",
    fullDescription:
      "Dark pink Himalayan rock salt in 25/30 mesh, sieved for food and bulk export packaging.",
    image: "/images/dark-pink-25-30-mesh.jpg",
    alt: "Dark pink Himalayan rock salt sieved to 25/30 mesh for food and bulk export packaging",
    applications: [],
    packagingOptions: [],
    grades: ["25/30 Mesh"],
  },
];
