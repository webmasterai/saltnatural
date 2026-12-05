import { Gem, Globe, Handshake, Leaf } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const BENEFITS = [
  {
    icon: Gem,
    title: "Premium Quality",
    description:
      "Hand-selected, batch-graded crystals inspected for consistent color, mesh size, and mineral purity.",
  },
  {
    icon: Globe,
    title: "Worldwide Export",
    description:
      "Dependable containerized and retail-ready logistics serving food, spa, and industrial buyers globally.",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description:
      "Unrefined Himalayan salt mined from ancient deposits with zero artificial additives or bleaching.",
  },
  {
    icon: Handshake,
    title: "Trusted Partner",
    description:
      "Mine-direct sourcing, transparent export documentation, and flexible private-label packaging.",
  },
];

export function WhyChooseSection() {
  return (
    <section
      aria-label="Why Choose Natural Salt"
      className="border-t border-neutral-200 bg-[#EDEDED] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Advantage"
          title="Why Choose Natural Salt"
          align="center"
          className="mb-4"
        />
        <p className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-[#777777] sm:text-base">
          Direct from the Khewra Salt Range to international food, wellness, and
          agricultural markets—built on reliability and purity.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex flex-col border border-neutral-200/90 border-t-4 border-t-[#EF5B3F] bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center bg-[#FFF0E9] text-[#EF5B3F]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#2B2B2B]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
