import { ShieldCheck, Award, CheckCircle2, Globe2, PackageCheck, Factory } from "lucide-react";

const CERTIFICATIONS = [
  { icon: ShieldCheck, label: "ISO 9001 Certified" },
  { icon: CheckCircle2, label: "HACCP Compliant" },
  { icon: Award, label: "Halal Certified" },
  { icon: Factory, label: "Direct Khewra Source" },
  { icon: PackageCheck, label: "Lab-Tested (84 Minerals)" },
];

const EXPORT_STATS = [
  { value: "35+", label: "Countries Exported", sub: "USA, EU, Gulf & Asia" },
  { value: "100+", label: "Product Shapes", sub: "Edible, Lamps & Spa" },
  { value: "1,000+ MT", label: "Monthly Capacity", sub: "Consistent Mine Supply" },
  { value: "20ft / 40ft", label: "Container Loads", sub: "FCL & LCL Worldwide" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-neutral-200 bg-white py-5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-between">
          {CERTIFICATIONS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#2B2B2B] uppercase"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExportStatsStrip() {
  return (
    <section className="bg-[#141414] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#EF5B3F] uppercase">
              Global Export Scale
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
              Built for Wholesale &amp; Container-Scale Supply
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <Globe2 className="h-4 w-4 text-[#EF5B3F]" aria-hidden="true" />
            <span>Direct from Khewra Salt Range, Pakistan</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {EXPORT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="border border-white/10 bg-white/5 p-6 transition-colors hover:border-[#EF5B3F]/60"
            >
              <p className="font-serif text-3xl font-bold text-[#EF5B3F] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-bold tracking-wide text-white uppercase">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-neutral-400">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
