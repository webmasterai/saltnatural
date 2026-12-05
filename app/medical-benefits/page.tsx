import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Sparkles, Wind, Layers } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "Medical Benefits & Salt Therapy",
  description:
    "Explore Himalayan salt room halotherapy, respiratory wellness environments, and natural trace mineral composition.",
};

const HALOTHERAPY_PILLARS = [
  {
    index: "01",
    icon: Wind,
    title: "Respiratory & Airway Comfort",
    description:
      "Salt therapy rooms provide a calm, allergen-free microclimate widely embraced by spas and wellness studios to support clear breathing and relaxation.",
  },
  {
    index: "02",
    icon: Sparkles,
    title: "Skin & Restorative Wellness",
    description:
      "Mineral-rich bath soaks, sole preparations, and warm salt massage stones help exfoliate, soften skin, and ease everyday muscle tension.",
  },
  {
    index: "03",
    icon: Layers,
    title: "Architectural Salt Rooms",
    description:
      "Precision-cut Himalayan salt bricks and backlit wall panels transform hospitality spas, yoga studios, and residential retreats.",
  },
];

const TRACE_MINERALS = [
  {
    symbol: "NaCl",
    name: "Sodium Chloride",
    role: "Primary crystalline matrix providing clean, balanced salinity and natural crystal structure.",
  },
  {
    symbol: "Fe",
    name: "Iron Oxide",
    role: "Naturally occurring trace mineral responsible for Himalayan salt's warm rose, pink, and amber hues.",
  },
  {
    symbol: "Mg",
    name: "Magnesium",
    role: "Valued in bath and spa formulations for soothing warm-water mineral soaks.",
  },
  {
    symbol: "K / Ca",
    name: "Potassium & Calcium",
    role: "Essential trace electrolytes naturally present in unrefined Khewra halite deposits.",
  },
];

const WELLNESS_LINES = [
  {
    title: "Natural Bath Salt Chunks & Massage",
    description: "Unrefined crystals and smooth-polished massage stones for spa treatments.",
    image: "/images/Bath & Spa Salt.jpg",
    href: "/products?category=bath-salt",
  },
  {
    title: "Salt Lamps & Candle Holders",
    description: "Warm amber-glowing crystals crafted for serene living and wellness spaces.",
    image: "/images/7028658725918ea50cec64b99b0ac7a3.jpg",
    href: "/products?category=lamp-bowl",
  },
  {
    title: "Architectural Salt Slabs & Bricks",
    description: "Dense pink salt blocks and wall tiles for halotherapy rooms and saunas.",
    image: "/images/Salt Cooking Slabs & Natural Slabs.jpg",
    href: "/products?category=cooking-slabs",
  },
];

const LAMP_BENEFITS = [
  {
    num: "01",
    title: "Cleanse & Deodorize the Air",
    detail:
      "Through hygroscopy, warm salt crystals attract ambient water vapor along with dust, pollen, and smoke particles.",
  },
  {
    num: "02",
    title: "Reduce Allergy & Asthma Triggers",
    detail:
      "Helps trap airborne dust, pet dander, and mildew while supporting cleaner indoor breathing spaces.",
  },
  {
    num: "03",
    title: "Support Clearer Airways",
    detail:
      "Warm salt environments and salt inhalers are widely used to ease airway congestion and support cilial activity.",
  },
  {
    num: "04",
    title: "Increase Natural Energy",
    detail:
      "Balances indoor air overloaded by electronics' positive ions, creating a fresher, more invigorating atmosphere.",
  },
  {
    num: "05",
    title: "Counteract Electronic Overload",
    detail:
      "Placed near TVs, computers, and workspaces, salt lamps help balance indoor environments around everyday electronics.",
  },
  {
    num: "06",
    title: "Promote Restful Sleep",
    detail:
      "Warm amber glow and cleaner bedroom air help create a calm wind-down environment before sleep.",
  },
  {
    num: "07",
    title: "Improve Mood & Focus",
    detail:
      "Soothing natural illumination supports relaxation, evening unwinding, and daytime concentration.",
  },
  {
    num: "08",
    title: "Seasonal Mood Support",
    detail:
      "Soft, sunshine-warm light helps brighten shorter winter days and combat seasonal lethargy.",
  },
  {
    num: "09",
    title: "Reduce Static Electricity",
    detail:
      "Helps neutralize airborne ionized particles that contribute to everyday indoor static buildup.",
  },
  {
    num: "10",
    title: "Eco-Friendly Light Source",
    detail:
      "Carved from abundant Khewra reserves (projected 350+ years) and mounted on sustainable wood bases such as neem.",
  },
];

export default function MedicalBenefitsPage() {
  return (
    <div className="bg-white">
      {/* 1. Clean White Editorial Intro (No Background-Image Hero) */}
      <section className="border-b border-neutral-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#777777]"
          >
            <Link href="/" className="transition-colors hover:text-[#EF5B3F]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#2B2B2B]">Medical Benefits</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                <span className="h-0.5 w-6 bg-[#EF5B3F]" aria-hidden="true" />
                <span>Salt Room Therapy &amp; Halotherapy</span>
              </p>

              <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-bold tracking-tight text-[#2B2B2B] sm:text-5xl">
                Breathe Wellness,
                <span className="block text-[#EF5B3F]">Live Better</span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#777777]">
                Halotherapy—spending time in a climate-controlled room lined
                with natural Himalayan salt bricks—is widely embraced by spas,
                wellness centers, and hospitality retreats to support relaxation
                and respiratory comfort.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#2B2B2B]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
                  <span>100% unrefined Khewra salt bricks &amp; panels</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
                  <span>Zero synthetic dyes, binders, or chemical additives</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
                  <span>Custom sizing for spas, clinics, and home saunas</span>
                </li>
              </ul>

              <div className="mt-8">
                <Button href="/contact#inquiry" variant="primary" size="lg">
                  Inquire About Salt Bricks &amp; Panels
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-neutral-200 shadow-md">
                <Image
                  src="/images/Breathe Wellness, Live Better.jpg"
                  alt="Himalayan salt therapy room with backlit pink salt brick walls"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-Pillar Halotherapy Overview */}
      <section className="bg-[#EDEDED] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
              Holistic Environment
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
              How Himalayan Salt Supports Everyday Wellness
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
            {HALOTHERAPY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.index} className="bg-white p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center bg-[#FFF0E9] text-[#EF5B3F]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-3xl font-bold text-neutral-300">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#2B2B2B]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Natural Mineral Composition (#minerals) */}
      <section id="minerals" className="scroll-mt-20 bg-[#141414] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase">
              Pure Geochemistry
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              Natural Mineral Composition
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-300">
              Unrefined Himalayan crystal salt is composed primarily of sodium
              chloride alongside naturally occurring trace minerals that give
              the crystals their distinctive rose-amber color and clean,
              balanced profile.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-7">
            {TRACE_MINERALS.map((mineral) => (
              <div key={mineral.name} className="bg-[#141414] p-6">
                <span className="inline-block border border-[#EF5B3F]/40 bg-[#EF5B3F]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#EF5B3F]">
                  {mineral.symbol}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{mineral.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
                  {mineral.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 10 Benefits of Himalayan Salt Lamps */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
              Home &amp; Workspace Wellness
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
              10 Benefits of Himalayan Pink Salt Lamps
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-5">
            {LAMP_BENEFITS.map((benefit) => (
              <div key={benefit.num} className="bg-white p-6">
                <span className="font-serif text-2xl font-bold text-[#EF5B3F]">
                  {benefit.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#2B2B2B]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#777777]">
                  {benefit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Wellness Product Applications */}
      <section className="border-t border-neutral-200 bg-[#EDEDED] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                Spa &amp; Therapy Supply
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
                Wellness Product Lines
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#EF5B3F] transition-colors hover:text-[#B5653A]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WELLNESS_LINES.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden border border-neutral-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEDED]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-bold text-[#2B2B2B] transition-colors group-hover:text-[#EF5B3F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#777777]">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </div>
  );
}
