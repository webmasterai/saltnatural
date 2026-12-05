import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { VisionSection } from "@/components/home/VisionSection";
import { SaltTherapy } from "@/components/home/SaltTherapy";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ContactCta } from "@/components/home/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ProductsSection />
      <VisionSection />
      <SaltTherapy />
      <WhyChooseSection />
      <ContactCta />
    </>
  );
}
