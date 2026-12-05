import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function SaltTherapy() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-neutral-200 shadow-md">
            <Image
              src="/images/Breathe Wellness, Live Better.jpg"
              alt="Serene Himalayan salt therapy room with glowing pink salt brick walls and lounge chairs"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mb-2 inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#B5653A] uppercase">
            <span>Salt Room Therapy</span>
            <span className="h-px w-10 bg-[#B5653A]/60" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
            Breathe Wellness, Live Better
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#777777]">
            Experience the natural benefits of Himalayan salt through
            halotherapy—a holistic environment crafted with backlit salt
            bricks and therapeutic mineral air for respiratory comfort and
            overall well-being.
          </p>

          <div className="mt-8">
            <Button href="/medical-benefits" variant="primary" size="md">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
