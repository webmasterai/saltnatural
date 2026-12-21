import { getProducts, getSiteConfig } from "@/lib/cms/store";
import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { VisionSection } from "@/components/home/VisionSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ContactCta } from "@/components/home/ContactCta";
import { TrustStrip } from "@/components/home/TrustAndStatsStrip";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [site, products] = await Promise.all([getSiteConfig(), getProducts()]);

  return (
    <>
      <Hero slides={site.homepage.heroSlides} />
      <TrustStrip />
      <MotionReveal>
        <AboutSection about={site.homepage.about} />
      </MotionReveal>
      <ProductsSection section={site.homepage.productsSection} products={products} />
      <MotionReveal>
        <VisionSection vision={site.homepage.vision} />
      </MotionReveal>
      <MotionReveal>
        <WhyChooseSection whyChoose={site.homepage.whyChoose} />
      </MotionReveal>
      <ContactCta contactCta={site.homepage.contactCta} />
    </>
  );
}
