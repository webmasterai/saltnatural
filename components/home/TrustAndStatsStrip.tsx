import { ShieldCheck, Award, CheckCircle2, PackageCheck, Factory } from "lucide-react";

const CERTIFICATIONS = [
  { icon: ShieldCheck, label: "ISO 9001 Certified" },
  { icon: CheckCircle2, label: "HACCP Compliant" },
  { icon: Award, label: "Halal Certified" },
  { icon: Factory, label: "Khewra Direct Source" },
  { icon: PackageCheck, label: "Lab Tested (84 Minerals)" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-neutral-200 bg-white py-5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-between">
          {CERTIFICATIONS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#2B2B2B] uppercase"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EF5B3F]/10 text-[#EF5B3F]">
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
