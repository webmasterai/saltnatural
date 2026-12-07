import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SiteConfig } from "@/lib/cms/types";

interface ContactCtaProps {
  contactCta: SiteConfig["homepage"]["contactCta"];
}

export function ContactCta({ contactCta }: ContactCtaProps) {
  return (
    <section className="w-full bg-[#EF5B3F] py-8 text-white sm:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-[0.14em] text-white/90 uppercase">
            {contactCta.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
            {contactCta.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            {contactCta.description}
          </p>
        </div>

        <Link
          href={contactCta.ctaHref}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 bg-white px-7 py-3.5 text-base font-semibold text-[#141414] shadow-sm transition-colors duration-200 hover:bg-[#141414] hover:text-white focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-2 sm:w-auto"
        >
          <span>{contactCta.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
