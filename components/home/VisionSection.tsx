import { Button } from "@/components/ui/Button";

export function VisionSection() {
  return (
    <section
      className="relative overflow-hidden bg-black bg-cover bg-center bg-fixed py-20 sm:py-24"
      style={{
        backgroundImage:
          'url("/images/To%20be%20the%20world%27s%20most%20trusted%20supplier%20of%20Himalayan%20Salt..jpg")',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-black/60"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-2 inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#EF5B3F] uppercase">
          <span className="h-px w-8 bg-[#EF5B3F]/80" aria-hidden="true" />
          <span>Our Vision</span>
          <span className="h-px w-8 bg-[#EF5B3F]/80" aria-hidden="true" />
        </div>

        <h2 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          To be the world&apos;s most trusted supplier of Himalayan Salt.
        </h2>

        <div className="mt-7 flex justify-center">
          <Button href="/contact#inquiry" variant="primary" size="lg">
            Get Connected
          </Button>
        </div>
      </div>
    </section>
  );
}
