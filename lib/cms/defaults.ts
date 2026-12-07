import { PRODUCTS, PRODUCT_MEGA_MENU } from "@/lib/data";
import type { PagesConfig, SiteConfig } from "./types";

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  seo: {
    siteName: "Natural Salt",
    defaultTitle: "Natural Salt | Pure Himalayan Salt for the World",
    titleTemplate: "%s | Natural Salt",
    defaultDescription:
      "Natural Salt is an international Himalayan salt manufacturer and exporter sourcing pure rock salt, crystal white table salt, salt lamps, bath salts, and architectural salt tiles from Khewra Mines.",
  },
  header: {
    logo: "/images/natural-salt-logo.png",
    logoAlt: "Natural Salt",
    ctaLabel: "Inquiry",
    ctaHref: "/contact#inquiry",
    navItems: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products", hasMegaMenu: true },
      { label: "Salt Mines", href: "/salt-mines" },
      { label: "Medical Benefits", href: "/medical-benefits" },
      { label: "Contact Us", href: "/contact" },
    ],
    megaMenuColumns: PRODUCT_MEGA_MENU,
    megaMenuSpotlight: {
      eyebrow: "Export & Private Label",
      title: "Direct from Khewra Salt Mines",
      description:
        "In-house packing unit and QC department supplying bulk bags, retail pouches, and custom-carved salt lamps worldwide.",
      primaryCtaLabel: "View All Products",
      primaryCtaHref: "/products",
      secondaryCtaLabel: "Request Bulk Quote",
      secondaryCtaHref: "/contact#inquiry",
    },
  },
  footer: {
    logo: "/images/natural-salt-logo.png",
    description:
      "We introduce ourselves as a leading manufacturer and worldwide exporter of Himalayan salt & salt products such as natural lamps, crafted lamps, natural & crafted salt lumps, granulated salt, etc.",
    quickLinks: [
      { label: "Rock Salt", href: "/products?category=rock-salt" },
      { label: "Natural Salt", href: "/products" },
      { label: "Black Color Salt", href: "/products?category=black-salt" },
      { label: "Salt Mines", href: "/salt-mines" },
      { label: "Medical Benefits", href: "/medical-benefits" },
    ],
    bottomLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Contact Us", href: "/contact" },
    ],
    contact: {
      mob1: "+92-300-7674041",
      mob2: "+92 333 222 8221",
      md: "Mian Kabir Ahmad",
      infoEmail: "info@saltnatural.com",
      personalEmail: "miankabirahmad@gmail.com",
    },
    headOffice: {
      companyName: "Mian Kabir International",
      address: "Karimia Building Khewra (Distt. Jhelum), Pakistan.",
      phone: "+92-544-231147",
      fax: "+92-544-231616",
    },
    copyrightText: "Natural Salt. All Rights Reserved.",
  },
  whatsapp: {
    enabled: true,
    number: "923007674041",
    label: "Chat with Natural Salt on WhatsApp",
  },
  homepage: {
    heroSlides: [
      {
        number: "01",
        heading: "PURE HIMALAYAN SALT FOR THE WORLD",
        description: "Natural Goodness • Global Quality • Sustainable Future",
        ctaLabel: "Explore Our Products",
        ctaHref: "/products",
        bottomTitle: "Himalayan Origin",
        bottomSubtitle:
          "Pure pink salt crystals sourced from the foothills of the Himalayas.",
        image: "/images/crousel-1.jfif",
        alt: "Pink Himalayan salt crystals in a brass scoop with snow-capped Himalayan mountains",
      },
      {
        number: "02",
        heading: "FROM THE HEART OF KHEWRA MINES",
        description:
          "Discover the natural heritage and purity of Himalayan salt from Pakistan.",
        ctaLabel: "Explore Salt Mines",
        ctaHref: "/salt-mines",
        bottomTitle: "Khewra Salt Mines",
        bottomSubtitle:
          "Ancient marine halite seams hand-selected for consistent purity.",
        image: "/images/crousel2.jfif",
        alt: "Illuminated arched tunnel inside the Khewra Salt Mines in Pakistan",
      },
      {
        number: "03",
        heading: "PREMIUM HIMALAYAN SALT PRODUCTS",
        description:
          "Quality salt solutions for global markets and diverse industries.",
        ctaLabel: "View Our Products",
        ctaHref: "/products",
        bottomTitle: "Culinary & Industrial Grades",
        bottomSubtitle:
          "Fine, coarse, and custom-sieved rock and crystal white salts.",
        image: "/images/crousel3.jfif",
        alt: "Wooden bowls filled with pink Himalayan rock salt and crystal white table salt",
      },
      {
        number: "04",
        heading: "NATURE'S BEAUTY, GLOBAL QUALITY",
        description:
          "Bringing the natural beauty of Himalayan salt to the world.",
        ctaLabel: "Discover Our Products",
        ctaHref: "/products#salt-lamps-decor",
        bottomTitle: "Salt Lamps & Décor",
        bottomSubtitle:
          "Hand-carved amber-glowing salt lamps and architectural wellness pieces.",
        image: "/images/crousel4.jfif",
        alt: "Warm glowing hand-carved Himalayan salt lamp in a modern living room",
      },
    ],
    about: {
      eyebrow: "About Natural Salt",
      heading: "From the Heart of Khewra Mines",
      description:
        "We are a leading exporter of premium Himalayan salt, sourced from the world-famous Khewra Salt Mines in Pakistan. Our commitment is to deliver pure, natural, and high-quality salt to clients around the globe.",
      image: "/images/khewra-salt-mine.jpg",
      imageAlt: "Illuminated salt crystal tunnel inside the Khewra Salt Mines",
      ctaLabel: "Learn More",
      ctaHref: "/about",
      highlights: [
        {
          title: "Direct Mine Access",
          description:
            "Sourced directly from Khewra Salt Mines for consistent purity and supply.",
        },
        {
          title: "Global Export Network",
          description:
            "Containerized bulk and retail shipments to international B2B partners.",
        },
        {
          title: "Custom Packaging",
          description:
            "Flexible food-grade pouches, jars, grinders, and bulk totes tailored to your market.",
        },
      ],
    },
    productsSection: {
      eyebrow: "Our Expertise",
      heading: "Premium Salt Products",
      featuredSlugs: [
        "himalayan-rock-salt",
        "crystal-white-table-salt",
        "salt-lamps-decor",
        "salt-cooking-slabs",
        "natural-bath-salt-chunks",
        "animal-lick-salt",
      ],
    },
    vision: {
      eyebrow: "Our Vision",
      heading: "To be the world's most trusted supplier of Himalayan Salt.",
      backgroundImage: "/images/khewra-vision-bg.jpg",
      ctaLabel: "Get Connected",
      ctaHref: "/contact#inquiry",
    },
    saltTherapy: {
      eyebrow: "Salt Room Therapy",
      heading: "Breathe Wellness, Live Better",
      description:
        "Experience the natural benefits of Himalayan salt through halotherapy—a holistic environment crafted with backlit salt bricks and therapeutic mineral air for respiratory comfort and overall well-being.",
      image: "/images/breathe-wellness-live-better.jpg",
      imageAlt:
        "Serene Himalayan salt therapy room with glowing pink salt brick walls and lounge chairs",
      ctaLabel: "Learn More",
      ctaHref: "/medical-benefits",
    },
    whyChoose: {
      eyebrow: "Our Advantage",
      heading: "Why Choose Natural Salt",
      subtitle:
        "Direct from the Khewra Salt Range to international food, wellness, and agricultural markets—built on reliability and purity.",
      benefits: [
        {
          icon: "gem",
          title: "Premium Quality",
          description:
            "Hand-selected, batch-graded crystals inspected for consistent color, mesh size, and mineral purity.",
        },
        {
          icon: "globe",
          title: "Worldwide Export",
          description:
            "Dependable containerized and retail-ready logistics serving food, spa, and industrial buyers globally.",
        },
        {
          icon: "leaf",
          title: "100% Natural",
          description:
            "Unrefined Himalayan salt mined from ancient deposits with zero artificial additives or bleaching.",
        },
        {
          icon: "handshake",
          title: "Trusted Partner",
          description:
            "Mine-direct sourcing, transparent export documentation, and flexible private-label packaging.",
        },
      ],
    },
    contactCta: {
      eyebrow: "Global B2B Export Desk",
      heading: "Ready to Source Pure Himalayan Salt?",
      description:
        "Partner with Natural Salt for bulk containers, private-label packaging, and consistent mine-direct supply.",
      ctaLabel: "Start an Inquiry",
      ctaHref: "/contact#inquiry",
    },
  },
};

export const DEFAULT_PRODUCTS = PRODUCTS;

export const DEFAULT_PAGES_CONFIG: PagesConfig = {
  about: {
    heroEyebrow: "Natural Salt Company",
    heroTitle: "Crafted in Khewra.",
    heroTitleHighlight: "Exported Worldwide.",
    heroSubtitle:
      "Leading manufacturer and worldwide exporter of Himalayan salt products—combining mine-direct sourcing, an in-house packing unit, and dedicated quality control.",
    heroImage: "/images/khewra-salt-mine.jpg",
    keyFigures: [
      { value: "1,400+", unit: "Tons / Day", label: "700 km Coastal Sea Salt Belt" },
      { value: "200", unit: "Tons / Day", label: "Tharparkar & Rahim Yar Khan Lakes" },
      { value: "100%", unit: "In-House", label: "Dedicated Packing & QC Unit" },
    ],
    whoWeAreEyebrow: "Who We Are",
    whoWeAreTitle: "Built for Scale, Inspected for Purity",
    whoWeAreParagraphs: [
      "From raw Himalayan rock salt lumps and granulated food grades to hundreds of sculpted salt lamp designs, we manage sourcing, carving, packing, and export grading under one roof.",
      "Our dedicated packing facility and internal QC department ensure every lamp, crystal, and bulk container meets strict international buyer specifications.",
    ],
    whoWeAreImage: "/images/7028658725918ea50cec64b99b0ac7a3.jpg",
    whoWeAreImageCaption: "In-House Packing & QC Facility",
    lampVarieties: [
      { name: "Natural & Crafted Lamps", detail: "Diamond, Flower, Mushroom, Tear-Drop, Football & Globe shapes" },
      { name: "Crystal & Colour Grades", detail: "Pink, Grey & Black Crystal Lamps in Bean and Egg sizes" },
      { name: "Salt Lumps & Crystals", detail: "Raw natural boulders and hand-shaped mineral lumps" },
      { name: "Artisan Salt Animals", detail: "Hand-carved Dog, Elephant, Lion & custom handicrafts" },
      { name: "Granulated & Bath Salt", detail: "Sieved culinary, spa, and industrial mineral grades" },
      { name: "Export Packaging & QC", detail: "In-house packing unit with categorized quality inspection" },
    ],
    heritageEyebrow: "Geological & Historical Legacy",
    heritageTitle: '"Salarium" — Worth Its Weight in History',
    heritageQuoteNote:
      'Ancient cultures traded salt cakes as currency, and the word "salary" originates from the Latin salarium—the salt wages paid to Roman soldiers.',
    heritageParagraphs: [
      "Like natural spring water, the biophysical quality of natural crystalline salt depends directly on its geological origin. Salt is vital for both humans and animals, and Pakistan's mineral landscape spans ancient Himalayan rock salt seams alongside a 700 km coastal sea-salt belt (producing over 1,400 tons per day) and lake deposits in Tharparkar and Rahim Yar Khan (200 tons per day).",
      "Common salt—sodium chloride (NaCl)—is obtained either by evaporating sea water or by mining ancient mineral rock salt deposits formed over millions of years.",
    ],
    whyRockSaltEyebrow: "Unrefined Advantage",
    whyRockSaltTitle: "Why Rock Salt Over Processed Sea Salt?",
    whyRockSaltDescription:
      "Natural Himalayan rock salt is free from heat processing and synthetic chemical additives—preserving its pure crystalline structure from mine to table.",
    whyRockSaltImage: "/images/himalayan-rock-salt-dark-pink-raw.jpg",
    additivesAvoided: [
      "Silicon Aluminates",
      "Potassium Iodide",
      "Tricalcium Phosphate",
      "Magnesium Carbonate",
      "Sodium Bicarbonate",
    ],
    applications: [
      {
        index: "01",
        title: "Culinary & Nutrition",
        description:
          "Essential for human and animal nutrition—delivering clean taste and natural trace minerals without chemical anti-caking additives.",
      },
      {
        index: "02",
        title: "Water Softening Plants",
        description:
          "Removes calcium and magnesium hardness compounds in residential, commercial, and industrial water-softening systems.",
      },
      {
        index: "03",
        title: "Chemical & Oil/Gas Industry",
        description:
          "Core raw material for sodium bicarbonate, caustic soda, hydrochloric acid, chlorine, soap, glazes, and metallurgical flux.",
      },
      {
        index: "04",
        title: "Winter Road De-Icing",
        description:
          "Lowers the melting point of ice during winter months to keep northern highways, streets, and thoroughfares clear.",
      },
    ],
    showcaseEyebrow: "Product Craftsmanship",
    showcaseTitle: "What We're Working On",
  },
  saltMines: {
    heroEyebrow: "Khewra Salt Mines • Pakistan",
    heroTitle: "Khewra Salt Mines",
    heroSubtitle:
      "The world's second-largest rock salt reserve—delivering pure Himalayan halite backed by over two millennia of natural heritage.",
    heroImage: "/images/crousel2.jfif",
    historyEyebrow: "Historical Background",
    historyTitle: "Over Two Millennia of Mineral Heritage",
    timelineEras: [
      {
        era: "326 B.C.",
        title: "Discovery Near River Jhelum",
        description:
          "Horses of Alexander the Great's army were found licking exposed salt outcrops 35–40 km from Khewra prior to the battle with Raja Porus.",
      },
      {
        era: "Pre-1872",
        title: "Janjua Rajas & Outcrop Heritage",
        description:
          "Operated by the Janjua Rajas before British administration, Khewra Gorge is known as a 'Museum of Geology' exposing Pre-Cambrian to recent strata.",
      },
      {
        era: "1872 — Present",
        title: "Dr. H. Warth's Scientific Tunnel",
        description:
          "UK mining engineer Dr. H. Warth engineered the ground-level main tunnel and room-and-pillar system still in operation across 17 levels today.",
      },
    ],
    gorgeImage: "/images/khewra-salt-mine.jpg",
    gorgeCaptionEyebrow: "Khewra Gorge",
    gorgeCaptionTitle: 'Known Worldwide as a "Museum of Geology"',
    geologyEyebrow: "Geology & Scale",
    geologyTitle: "Salt Range Profile & Production",
    geologyDescription:
      "Alongside domestic supply to the Imperial Chemical Industries (ICI) Soda Ash Plant (established 1938), Ittehad Chemicals Limited (Faisalabad), and regional tanneries, selected food-grade salt and handcrafted décor are exported globally.",
    geologyImage: "/images/khewra-vision-bg.jpg",
    conservationLabelLeft: "50% Extracted Seam",
    conservationLabelRight: "50% Structural Salt Pillars",
    conservationNote:
      "Dr. Warth's 1872 scientific room-and-pillar method preserves half of every seam to support the mountain overhead.",
    geologyMetrics: [
      { value: "300 km", label: "Salt Range Length (186 miles × 8–30 km wide)" },
      { value: "4,990 ft", label: "Highest Peak at Sakesar (2,200 ft avg)" },
      { value: "370,000 t", label: "Annual Rock Salt Production" },
      { value: "Kohat Belt", label: "Secondary Range (Jatta Ismail Khel to Karak)" },
    ],
    extractionEyebrow: "Quality Control",
    extractionTitle: "From Mine Seam to Export Container",
    processSteps: [
      {
        index: "01",
        title: "Mine-Direct Seam Selection",
        description:
          "Raw halite boulders are selected directly from distinct pink, white, and black mineral seams across Khewra's working levels.",
      },
      {
        index: "02",
        title: "Crushing, Sieving & QC",
        description:
          "Controlled crushing, precision mesh grading (2–5 mm & 20–50 mesh), magnetic separation, and in-house QC categorization.",
      },
      {
        index: "03",
        title: "Export-Grade Packaging",
        description:
          "Packed in our dedicated unit into 25 kg bags, 1 MT jumbo totes, retail pouches, or foam-protected lamp cartons.",
      },
    ],
  },
  medicalBenefits: {
    introEyebrow: "Salt Room Therapy & Halotherapy",
    introTitle: "Breathe Wellness,",
    introTitleHighlight: "Live Better",
    introDescription:
      "Halotherapy—spending time in a climate-controlled room lined with natural Himalayan salt bricks—is widely embraced by spas, wellness centers, and hospitality retreats to support relaxation and respiratory comfort.",
    introBullets: [
      "100% unrefined Khewra salt bricks & panels",
      "Zero synthetic dyes, binders, or chemical additives",
      "Custom sizing for spas, clinics, and home saunas",
    ],
    introCtaLabel: "Inquire About Salt Bricks & Panels",
    introImage: "/images/breathe-wellness-live-better.jpg",
    pillarsEyebrow: "Holistic Environment",
    pillarsTitle: "How Himalayan Salt Supports Everyday Wellness",
    pillars: [
      {
        index: "01",
        title: "Respiratory & Airway Comfort",
        description:
          "Salt therapy rooms provide a calm, allergen-free microclimate widely embraced by spas and wellness studios to support clear breathing and relaxation.",
      },
      {
        index: "02",
        title: "Skin & Restorative Wellness",
        description:
          "Mineral-rich bath soaks, sole preparations, and warm salt massage stones help exfoliate, soften skin, and ease everyday muscle tension.",
      },
      {
        index: "03",
        title: "Architectural Salt Rooms",
        description:
          "Precision-cut Himalayan salt bricks and backlit wall panels transform hospitality spas, yoga studios, and residential retreats.",
      },
    ],
    mineralsEyebrow: "Pure Geochemistry",
    mineralsTitle: "Natural Mineral Composition",
    mineralsDescription:
      "Unrefined Himalayan crystal salt is composed primarily of sodium chloride alongside naturally occurring trace minerals that give the crystals their distinctive rose-amber color and clean, balanced profile.",
    minerals: [
      {
        symbol: "NaCl",
        name: "Sodium Chloride",
        role: "Primary crystalline matrix providing clean, balanced salinity and natural crystal structure.",
      },
      {
        symbol: "Fe",
        name: "Iron Oxide",
        role: "Naturally occurring trace mineral responsible for Himalayan salt's warm rose, pink, and amber hues.",
      },
      {
        symbol: "Mg",
        name: "Magnesium",
        role: "Valued in bath and spa formulations for soothing warm-water mineral soaks.",
      },
      {
        symbol: "K / Ca",
        name: "Potassium & Calcium",
        role: "Essential trace electrolytes naturally present in unrefined Khewra halite deposits.",
      },
    ],
    lampBenefitsEyebrow: "Home & Workspace Wellness",
    lampBenefitsTitle: "10 Benefits of Himalayan Pink Salt Lamps",
    lampBenefits: [
      { num: "01", title: "Cleanse & Deodorize the Air", detail: "Through hygroscopy, warm salt crystals attract ambient water vapor along with dust, pollen, and smoke particles." },
      { num: "02", title: "Reduce Allergy & Asthma Triggers", detail: "Helps trap airborne dust, pet dander, and mildew while supporting cleaner indoor breathing spaces." },
      { num: "03", title: "Support Clearer Airways", detail: "Warm salt environments and salt inhalers are widely used to ease airway congestion and support cilial activity." },
      { num: "04", title: "Increase Natural Energy", detail: "Balances indoor air overloaded by electronics' positive ions, creating a fresher, more invigorating atmosphere." },
      { num: "05", title: "Counteract Electronic Overload", detail: "Placed near TVs, computers, and workspaces, salt lamps help balance indoor environments around everyday electronics." },
      { num: "06", title: "Promote Restful Sleep", detail: "Warm amber glow and cleaner bedroom air help create a calm wind-down environment before sleep." },
      { num: "07", title: "Improve Mood & Focus", detail: "Soothing natural illumination supports relaxation, evening unwinding, and daytime concentration." },
      { num: "08", title: "Seasonal Mood Support", detail: "Soft, sunshine-warm light helps brighten shorter winter days and combat seasonal lethargy." },
      { num: "09", title: "Reduce Static Electricity", detail: "Helps neutralize airborne ionized particles that contribute to everyday indoor static buildup." },
      { num: "10", title: "Eco-Friendly Light Source", detail: "Carved from abundant Khewra reserves (projected 350+ years) and mounted on sustainable wood bases such as neem." },
    ],
    wellnessEyebrow: "Spa & Therapy Supply",
    wellnessTitle: "Wellness Product Lines",
    wellnessLines: [
      {
        title: "Natural Bath Salt Chunks & Massage",
        description: "Unrefined crystals and smooth-polished massage stones for spa treatments.",
        image: "/images/bath-and-spa-salt.jpg",
        href: "/products?category=bath-salt",
      },
      {
        title: "Salt Lamps & Candle Holders",
        description: "Warm amber-glowing crystals crafted for serene living and wellness spaces.",
        image: "/images/7028658725918ea50cec64b99b0ac7a3.jpg",
        href: "/products?category=lamp-bowl",
      },
      {
        title: "Architectural Salt Slabs & Bricks",
        description: "Dense pink salt blocks and wall tiles for halotherapy rooms and saunas.",
        image: "/images/salt-cooking-slabs.jpg",
        href: "/products?category=cooking-slabs",
      },
    ],
  },
  productsPage: {
    heroEyebrow: "Export Catalog",
    heroTitle: "Salt Natural Products",
    heroSubtitle:
      "Manufacturer and worldwide exporter of Himalayan rock salt, culinary cooking slabs, sculpted salt lamps, bath & massage salts, and livestock mineral licks.",
    heroImage: "/images/crousel3.jfif",
  },
  contactPage: {
    heroEyebrow: "Global Export & B2B Desk",
    heroTitle: "Partner With Natural Salt",
    heroSubtitle:
      "Request FOB or CIF export quotations, private-label packaging specs, or sample dispatches directly from our Khewra sourcing and packing facility.",
    heroImage: "/images/crousel-1.jfif",
    packingTitle: "In-House Packing & QC",
    packingDescription:
      "Dedicated packing unit for 25 kg export sacks, 1 MT totes, custom retail pouches, and foam-protected salt lamp cartons.",
    processTitle: "How Export Inquiries Work",
    processSteps: [
      { step: "01", title: "Specification Review", detail: "Share your required salt grade, mesh size, lamp shape, or private-label format." },
      { step: "02", title: "Packing & QC Confirmation", detail: "Our in-house packing and QC team confirms bag/carton specs and compliance docs." },
      { step: "03", title: "FOB / CIF Quotation", detail: "Receive tailored pricing, container loadability, and export dispatch timelines." },
    ],
    mapEyebrow: "Location",
    mapTitle: "Khewra Salt Range, Pakistan",
    mapSubtitle: "Khewra / Pind Dadan Khan, District Jhelum, Punjab",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=72.9700%2C32.6150%2C73.0400%2C32.6650&layer=mapnik&marker=32.6410%2C73.0080",
    resourcesTitle: "Review Specifications Before Ordering",
    resourcesSubtitle:
      "Explore our complete catalog of grades, packaging formats, and mine heritage.",
  },
};
