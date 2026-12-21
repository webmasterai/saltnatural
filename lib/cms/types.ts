export type AdminRole = "Owner" | "Editor" | "Viewer";

export interface CmsUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  passwordHash: string;
  tokenVersion?: number;
  createdAt: string;
}

export interface SafeCmsUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  createdAt: string;
}

export interface HeroSlide {
  number: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  bottomTitle: string;
  bottomSubtitle: string;
  image: string;
  alt: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface SiteConfig {
  seo: {
    siteName: string;
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
  };
  header: {
    logo: string;
    logoAlt: string;
    ctaLabel: string;
    ctaHref: string;
    navItems: NavItem[];
    megaMenuColumns: MegaMenuColumn[];
    megaMenuSpotlight: {
      eyebrow: string;
      title: string;
      description: string;
      primaryCtaLabel: string;
      primaryCtaHref: string;
      secondaryCtaLabel: string;
      secondaryCtaHref: string;
    };
  };
  footer: {
    logo: string;
    description: string;
    quickLinks: { label: string; href: string }[];
    bottomLinks: { label: string; href: string }[];
    contact: {
      mob1: string;
      mob2: string;
      md: string;
      infoEmail: string;
      personalEmail: string;
    };
    headOffice: {
      companyName: string;
      address: string;
      phone: string;
      fax: string;
    };
    copyrightText: string;
  };
  whatsapp: {
    enabled: boolean;
    number: string;
    label: string;
  };
  homepage: {
    heroSlides: HeroSlide[];
    about: {
      eyebrow: string;
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      ctaLabel: string;
      ctaHref: string;
      highlights: { title: string; description: string }[];
    };
    productsSection: {
      eyebrow: string;
      heading: string;
      featuredSlugs: string[];
    };
    vision: {
      eyebrow: string;
      heading: string;
      backgroundImage: string;
      ctaLabel: string;
      ctaHref: string;
    };
    saltTherapy: {
      eyebrow: string;
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      ctaLabel: string;
      ctaHref: string;
    };
    whyChoose: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      benefits: { title: string; description: string; icon: "gem" | "globe" | "leaf" | "handshake" }[];
    };
    contactCta: {
      eyebrow: string;
      heading: string;
      description: string;
      ctaLabel: string;
      ctaHref: string;
    };
  };
}

export interface PagesConfig {
  about: {
    heroEyebrow: string;
    heroTitle: string;
    heroTitleHighlight: string;
    heroSubtitle: string;
    heroImage: string;
    keyFigures: { value: string; unit: string; label: string }[];
    whoWeAreEyebrow: string;
    whoWeAreTitle: string;
    whoWeAreParagraphs: string[];
    whoWeAreImage: string;
    whoWeAreImageCaption: string;
    lampVarieties: { name: string; detail: string }[];
    heritageEyebrow: string;
    heritageTitle: string;
    heritageQuoteNote: string;
    heritageParagraphs: string[];
    whyRockSaltEyebrow: string;
    whyRockSaltTitle: string;
    whyRockSaltDescription: string;
    whyRockSaltImage: string;
    additivesAvoided: string[];
    applications: { index: string; title: string; description: string }[];
    showcaseEyebrow: string;
    showcaseTitle: string;
  };
  saltMines: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImage: string;
    historyEyebrow: string;
    historyTitle: string;
    timelineEras: { era: string; title: string; description: string }[];
    gorgeImage: string;
    gorgeCaptionEyebrow: string;
    gorgeCaptionTitle: string;
    geologyEyebrow: string;
    geologyTitle: string;
    geologyDescription: string;
    geologyImage: string;
    conservationLabelLeft: string;
    conservationLabelRight: string;
    conservationNote: string;
    geologyMetrics: { value: string; label: string }[];
    extractionEyebrow: string;
    extractionTitle: string;
    processSteps: { index: string; title: string; description: string }[];
  };
  medicalBenefits: {
    introEyebrow: string;
    introTitle: string;
    introTitleHighlight: string;
    introDescription: string;
    introBullets: string[];
    introCtaLabel: string;
    introImage: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillars: { index: string; title: string; description: string }[];
    mineralsEyebrow: string;
    mineralsTitle: string;
    mineralsDescription: string;
    minerals: { symbol: string; name: string; role: string }[];
    lampBenefitsEyebrow: string;
    lampBenefitsTitle: string;
    lampBenefits: { num: string; title: string; detail: string }[];
    wellnessEyebrow: string;
    wellnessTitle: string;
    wellnessLines: { title: string; description: string; image: string; href: string }[];
  };
  productsPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImage: string;
  };
  contactPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImage: string;
    packingTitle: string;
    packingDescription: string;
    processTitle: string;
    processSteps: { step: string; title: string; detail: string }[];
    mapEyebrow: string;
    mapTitle: string;
    mapSubtitle: string;
    mapEmbedUrl: string;
    resourcesTitle: string;
    resourcesSubtitle: string;
  };
}

export interface CmsInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  destination: string;
  product: string;
  volume: string;
  message: string;
  status: "New" | "Reviewed" | "Replied";
  createdAt: string;
}

export interface CmsActivity {
  id: string;
  actor: string;
  action: string;
  section: string;
  timestamp: string;
}
