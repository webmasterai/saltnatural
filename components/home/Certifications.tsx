import { ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Certifications() {
  return (
    <section className="border-y border-neutral-200/80 bg-[#EDEDED] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Certifications"
          title="Quality & Export Documentation"
          align="center"
        />

        <div className="mx-auto mt-8 max-w-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center bg-[#FFF0E9] text-[#EF5B3F]">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-sm leading-relaxed text-[#777777] sm:text-base">
            We maintain strict batch traceability, food-grade sieving, and
            export-ready packaging standards. Official quality, food-safety, and
            compliance certificates applicable to your destination market are
            shared directly upon B2B verification and order inquiry.
          </p>
          <div className="mt-5">
            <Button href="/contact#inquiry" variant="outline" size="md">
              Request Compliance Documents
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
