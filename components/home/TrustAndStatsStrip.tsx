import { ShieldCheck, Award, CheckCircle2, PackageCheck, Factory } from "lucide-react";

const CERTIFICATIONS = [
  { icon: ShieldCheck, label: "ISO 9001", sub: "Quality Certified" },
  { icon: CheckCircle2, label: "HACCP", sub: "Food Safety" },
  { icon: Award, label: "Halal Certified", sub: "Global Export" },
  { icon: Factory, label: "Khewra Direct", sub: "Mine-to-Port" },
  { icon: PackageCheck, label: "Lab Tested", sub: "84 Trace Minerals" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-neutral-200 bg-white py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CERTIFICATIONS.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-3 border border-neutral-200 bg-[#FAFAFA] px-4 py-3 transition-colors hover:border-[#EF5B3F]/50"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#EF5B3F]/10 text-[#EF5B3F]">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold tracking-wide text-[#2B2B2B] uppercase">
                  {label}
                </p>
                <p className="truncate text-[11px] text-[#777777]">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
