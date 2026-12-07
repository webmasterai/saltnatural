"use client";

import { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import type { SiteConfig } from "@/lib/cms/types";
import type { ProductItem } from "@/lib/data";
import { FieldInput, FieldTextarea, ImagePickerField, type MediaFile } from "./CmsFields";

interface HomepageEditorProps {
  site: SiteConfig;
  products: ProductItem[];
  media: MediaFile[];
  canEdit: boolean;
  onSave: (nextSite: SiteConfig, label: string) => Promise<void>;
  onOpenProductsTab: () => void;
}

const TABS = [
  { id: "hero", label: "Hero Carousel" },
  { id: "about", label: "About Section" },
  { id: "products", label: "Products Grid" },
  { id: "vision", label: "Vision Banner" },
  { id: "therapy", label: "Salt Therapy" },
  { id: "why", label: "Why Choose Us" },
  { id: "cta", label: "Contact CTA" },
] as const;

export function HomepageEditor({
  site,
  products,
  media,
  canEdit,
  onSave,
  onOpenProductsTab,
}: HomepageEditorProps) {
  const [draft, setDraft] = useState<SiteConfig>(site);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("hero");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(draft, `Homepage (${tab})`);
    } finally {
      setSaving(false);
    }
  };

  const hp = draft.homepage;

  const setHp = (patch: Partial<SiteConfig["homepage"]>) => {
    setDraft((prev) => ({
      ...prev,
      homepage: { ...prev.homepage, ...patch },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border border-neutral-200 bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors ${
                tab === t.id
                  ? "bg-[#EF5B3F] text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={!canEdit || saving}
          onClick={handleSave}
          className="inline-flex items-center gap-2 bg-[#EF5B3F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B5653A] disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Homepage"}</span>
        </button>
      </div>

      {tab === "hero" && (
        <div className="space-y-5">
          {hp.heroSlides.map((slide, idx) => (
            <div key={idx} className="border border-neutral-200 bg-white p-6">
              <div className="mb-4 flex items-center justify-between border-b border-neutral-100 pb-3">
                <h3 className="text-sm font-bold text-neutral-900">
                  Slide {slide.number || idx + 1}
                </h3>
                {hp.heroSlides.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setHp({
                        heroSlides: hp.heroSlides.filter((_, i) => i !== idx),
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FieldInput
                  label="Slide Number"
                  value={slide.number}
                  onChange={(v) => {
                    const next = [...hp.heroSlides];
                    next[idx] = { ...slide, number: v };
                    setHp({ heroSlides: next });
                  }}
                />
                <FieldInput
                  label="Heading"
                  value={slide.heading}
                  onChange={(v) => {
                    const next = [...hp.heroSlides];
                    next[idx] = { ...slide, heading: v };
                    setHp({ heroSlides: next });
                  }}
                />
                <FieldInput
                  label="Description"
                  value={slide.description}
                  onChange={(v) => {
                    const next = [...hp.heroSlides];
                    next[idx] = { ...slide, description: v };
                    setHp({ heroSlides: next });
                  }}
                />
                <div className="grid grid-cols-2 gap-3">
                  <FieldInput
                    label="Button Text"
                    value={slide.ctaLabel}
                    onChange={(v) => {
                      const next = [...hp.heroSlides];
                      next[idx] = { ...slide, ctaLabel: v };
                      setHp({ heroSlides: next });
                    }}
                  />
                  <FieldInput
                    label="Button Link"
                    value={slide.ctaHref}
                    onChange={(v) => {
                      const next = [...hp.heroSlides];
                      next[idx] = { ...slide, ctaHref: v };
                      setHp({ heroSlides: next });
                    }}
                  />
                </div>
                <FieldInput
                  label="Bottom Title"
                  value={slide.bottomTitle}
                  onChange={(v) => {
                    const next = [...hp.heroSlides];
                    next[idx] = { ...slide, bottomTitle: v };
                    setHp({ heroSlides: next });
                  }}
                />
                <FieldInput
                  label="Bottom Subtitle"
                  value={slide.bottomSubtitle}
                  onChange={(v) => {
                    const next = [...hp.heroSlides];
                    next[idx] = { ...slide, bottomSubtitle: v };
                    setHp({ heroSlides: next });
                  }}
                />
              </div>
              <div className="mt-4">
                <ImagePickerField
                  label="Slide Background Image"
                  value={slide.image}
                  media={media}
                  onChange={(v) => {
                    const next = [...hp.heroSlides];
                    next[idx] = { ...slide, image: v };
                    setHp({ heroSlides: next });
                  }}
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setHp({
                heroSlides: [
                  ...hp.heroSlides,
                  {
                    number: String(hp.heroSlides.length + 1).padStart(2, "0"),
                    heading: "NEW SLIDE HEADING",
                    description: "Supporting description text.",
                    ctaLabel: "Explore Products",
                    ctaHref: "/products",
                    bottomTitle: "Slide Title",
                    bottomSubtitle: "Supporting bottom text.",
                    image: "/images/crousel-1.jfif",
                    alt: "Natural Salt slide",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-2 border border-dashed border-[#EF5B3F] bg-white px-4 py-2.5 text-xs font-semibold text-[#EF5B3F] hover:bg-[#EF5B3F] hover:text-white"
          >
            <Plus className="h-4 w-4" />
            <span>Add Carousel Slide</span>
          </button>
        </div>
      )}

      {tab === "about" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Eyebrow"
              value={hp.about.eyebrow}
              onChange={(v) => setHp({ about: { ...hp.about, eyebrow: v } })}
            />
            <FieldInput
              label="Heading"
              value={hp.about.heading}
              onChange={(v) => setHp({ about: { ...hp.about, heading: v } })}
            />
          </div>
          <FieldTextarea
            label="Description"
            value={hp.about.description}
            onChange={(v) => setHp({ about: { ...hp.about, description: v } })}
          />
          <ImagePickerField
            label="Section Image"
            value={hp.about.image}
            media={media}
            onChange={(v) => setHp({ about: { ...hp.about, image: v } })}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Button Text"
              value={hp.about.ctaLabel}
              onChange={(v) => setHp({ about: { ...hp.about, ctaLabel: v } })}
            />
            <FieldInput
              label="Button Link"
              value={hp.about.ctaHref}
              onChange={(v) => setHp({ about: { ...hp.about, ctaHref: v } })}
            />
          </div>
          <div className="space-y-3 border-t border-neutral-100 pt-4">
            <p className="text-xs font-bold tracking-wider text-neutral-700 uppercase">
              Highlights
            </p>
            {hp.about.highlights.map((h, i) => (
              <div key={i} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <FieldInput
                  label={`Highlight ${i + 1} Title`}
                  value={h.title}
                  onChange={(v) => {
                    const next = [...hp.about.highlights];
                    next[i] = { ...h, title: v };
                    setHp({ about: { ...hp.about, highlights: next } });
                  }}
                />
                <FieldInput
                  label={`Highlight ${i + 1} Description`}
                  value={h.description}
                  onChange={(v) => {
                    const next = [...hp.about.highlights];
                    next[i] = { ...h, description: v };
                    setHp({ about: { ...hp.about, highlights: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "products" && (
        <div className="space-y-5 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Eyebrow"
              value={hp.productsSection.eyebrow}
              onChange={(v) =>
                setHp({
                  productsSection: { ...hp.productsSection, eyebrow: v },
                })
              }
            />
            <FieldInput
              label="Heading"
              value={hp.productsSection.heading}
              onChange={(v) =>
                setHp({
                  productsSection: { ...hp.productsSection, heading: v },
                })
              }
            />
          </div>

          <div className="border-t border-neutral-100 pt-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold tracking-wider text-neutral-700 uppercase">
                  Select Products Shown on Homepage ({hp.productsSection.featuredSlugs.length} selected)
                </p>
                <p className="text-xs text-neutral-500">
                  Check/uncheck products to display in the homepage 3-column grid.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenProductsTab}
                className="border border-[#EF5B3F] px-3 py-1.5 text-xs font-semibold text-[#EF5B3F] hover:bg-[#EF5B3F] hover:text-white"
              >
                Edit Product Details &amp; Images &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => {
                const isSelected = hp.productsSection.featuredSlugs.includes(product.slug);
                return (
                  <label
                    key={product.slug}
                    className={`flex cursor-pointer items-center gap-3 border p-3 transition-colors ${
                      isSelected
                        ? "border-[#EF5B3F] bg-[#FFF0E9]/50"
                        : "border-neutral-200 hover:bg-neutral-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => {
                        const next = e.target.checked
                          ? [...hp.productsSection.featuredSlugs, product.slug]
                          : hp.productsSection.featuredSlugs.filter((s) => s !== product.slug);
                        setHp({
                          productsSection: {
                            ...hp.productsSection,
                            featuredSlugs: next,
                          },
                        });
                      }}
                      className="h-4 w-4 accent-[#EF5B3F]"
                    />
                    <div className="h-10 w-12 shrink-0 overflow-hidden bg-neutral-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={product.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-neutral-900">
                        {product.title}
                      </p>
                      <p className="truncate text-[11px] text-neutral-500">
                        {product.groupLabel}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === "vision" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Eyebrow"
              value={hp.vision.eyebrow}
              onChange={(v) => setHp({ vision: { ...hp.vision, eyebrow: v } })}
            />
            <FieldInput
              label="Heading"
              value={hp.vision.heading}
              onChange={(v) => setHp({ vision: { ...hp.vision, heading: v } })}
            />
          </div>
          <ImagePickerField
            label="Fixed Background Image"
            value={hp.vision.backgroundImage}
            media={media}
            onChange={(v) =>
              setHp({ vision: { ...hp.vision, backgroundImage: v } })
            }
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Button Text"
              value={hp.vision.ctaLabel}
              onChange={(v) => setHp({ vision: { ...hp.vision, ctaLabel: v } })}
            />
            <FieldInput
              label="Button Link"
              value={hp.vision.ctaHref}
              onChange={(v) => setHp({ vision: { ...hp.vision, ctaHref: v } })}
            />
          </div>
        </div>
      )}

      {tab === "therapy" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Eyebrow"
              value={hp.saltTherapy.eyebrow}
              onChange={(v) =>
                setHp({ saltTherapy: { ...hp.saltTherapy, eyebrow: v } })
              }
            />
            <FieldInput
              label="Heading"
              value={hp.saltTherapy.heading}
              onChange={(v) =>
                setHp({ saltTherapy: { ...hp.saltTherapy, heading: v } })
              }
            />
          </div>
          <FieldTextarea
            label="Description"
            value={hp.saltTherapy.description}
            onChange={(v) =>
              setHp({ saltTherapy: { ...hp.saltTherapy, description: v } })
            }
          />
          <ImagePickerField
            label="Salt Therapy Image"
            value={hp.saltTherapy.image}
            media={media}
            onChange={(v) =>
              setHp({ saltTherapy: { ...hp.saltTherapy, image: v } })
            }
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Button Text"
              value={hp.saltTherapy.ctaLabel}
              onChange={(v) =>
                setHp({ saltTherapy: { ...hp.saltTherapy, ctaLabel: v } })
              }
            />
            <FieldInput
              label="Button Link"
              value={hp.saltTherapy.ctaHref}
              onChange={(v) =>
                setHp({ saltTherapy: { ...hp.saltTherapy, ctaHref: v } })
              }
            />
          </div>
        </div>
      )}

      {tab === "why" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Eyebrow"
              value={hp.whyChoose.eyebrow}
              onChange={(v) =>
                setHp({ whyChoose: { ...hp.whyChoose, eyebrow: v } })
              }
            />
            <FieldInput
              label="Heading"
              value={hp.whyChoose.heading}
              onChange={(v) =>
                setHp({ whyChoose: { ...hp.whyChoose, heading: v } })
              }
            />
          </div>
          <FieldTextarea
            label="Subtitle"
            value={hp.whyChoose.subtitle}
            onChange={(v) =>
              setHp({ whyChoose: { ...hp.whyChoose, subtitle: v } })
            }
          />
          <div className="space-y-4 border-t border-neutral-100 pt-4">
            {hp.whyChoose.benefits.map((b, i) => (
              <div key={i} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <FieldInput
                  label={`Benefit ${i + 1} Title`}
                  value={b.title}
                  onChange={(v) => {
                    const next = [...hp.whyChoose.benefits];
                    next[i] = { ...b, title: v };
                    setHp({ whyChoose: { ...hp.whyChoose, benefits: next } });
                  }}
                />
                <FieldInput
                  label={`Benefit ${i + 1} Description`}
                  value={b.description}
                  onChange={(v) => {
                    const next = [...hp.whyChoose.benefits];
                    next[i] = { ...b, description: v };
                    setHp({ whyChoose: { ...hp.whyChoose, benefits: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "cta" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Eyebrow"
              value={hp.contactCta.eyebrow}
              onChange={(v) =>
                setHp({ contactCta: { ...hp.contactCta, eyebrow: v } })
              }
            />
            <FieldInput
              label="Heading"
              value={hp.contactCta.heading}
              onChange={(v) =>
                setHp({ contactCta: { ...hp.contactCta, heading: v } })
              }
            />
          </div>
          <FieldTextarea
            label="Description"
            value={hp.contactCta.description}
            onChange={(v) =>
              setHp({ contactCta: { ...hp.contactCta, description: v } })
            }
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Button Text"
              value={hp.contactCta.ctaLabel}
              onChange={(v) =>
                setHp({ contactCta: { ...hp.contactCta, ctaLabel: v } })
              }
            />
            <FieldInput
              label="Button Link"
              value={hp.contactCta.ctaHref}
              onChange={(v) =>
                setHp({ contactCta: { ...hp.contactCta, ctaHref: v } })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
