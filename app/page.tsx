import { getProducts, getSiteConfig } from "@/lib/cms/store";
import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { VisionSection } from "@/components/home/VisionSection";
import { SaltTherapy } from "@/components/home/SaltTherapy";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ContactCta } from "@/components/home/ContactCta";
import { TrustStrip, ExportStatsStrip } from "@/components/home/TrustAndStatsStrip";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [site, products] = await Promise.all([getSiteConfig(), getProducts()]);

  return (
    <>
      <Hero slides={site.homepage.heroSlides} />
      <TrustStrip />
      <AboutSection about={site.homepage.about} />
      <ProductsSection section={site.homepage.productsSection} products={products} />
      <ExportStatsStrip />
      <VisionSection vision={site.homepage.vision} />
      <SaltTherapy saltTherapy={site.homepage.saltTherapy} />
      <WhyChooseSection whyChoose={site.homepage.whyChoose} />
      <ContactCta contactCta={site.homepage.contactCta} />
    </>
  );
}
