"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import type { PagesConfig } from "@/lib/cms/types";
import { FieldInput, FieldTextarea, ImagePickerField, type MediaFile } from "./CmsFields";

interface PagesEditorProps {
  pages: PagesConfig;
  media: MediaFile[];
  canEdit: boolean;
  onSave: (nextPages: PagesConfig, label: string) => Promise<void>;
}

const PAGE_TABS = [
  { id: "about", label: "About Us Page" },
  { id: "saltMines", label: "Salt Mines Page" },
  { id: "medicalBenefits", label: "Medical Benefits Page" },
  { id: "productsPage", label: "Products Banner" },
  { id: "contactPage", label: "Contact Us Page" },
] as const;

export function PagesEditor({ pages, media, canEdit, onSave }: PagesEditorProps) {
  const [draft, setDraft] = useState<PagesConfig>(pages);
  const [tab, setTab] = useState<(typeof PAGE_TABS)[number]["id"]>("about");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(draft, `Page (${tab})`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border border-neutral-200 bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {PAGE_TABS.map((t) => (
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
          <span>{saving ? "Saving..." : "Save Page Content"}</span>
        </button>
      </div>

      {/* ABOUT US PAGE — ALL SECTIONS */}
      {tab === "about" && (
        <div className="space-y-6">
          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              1. Hero Section &amp; Key Figures
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <FieldInput
                label="Eyebrow"
                value={draft.about.heroEyebrow}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, heroEyebrow: v } })
                }
              />
              <FieldInput
                label="Title Line 1"
                value={draft.about.heroTitle}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, heroTitle: v } })
                }
              />
              <FieldInput
                label="Title Highlight"
                value={draft.about.heroTitleHighlight}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    about: { ...draft.about, heroTitleHighlight: v },
                  })
                }
              />
            </div>
            <FieldTextarea
              label="Subtitle"
              value={draft.about.heroSubtitle}
              onChange={(v) =>
                setDraft({ ...draft, about: { ...draft.about, heroSubtitle: v } })
              }
            />
            <ImagePickerField
              label="Hero Background Image"
              value={draft.about.heroImage}
              media={media}
              onChange={(v) =>
                setDraft({ ...draft, about: { ...draft.about, heroImage: v } })
              }
            />
            <div className="space-y-3 border-t border-neutral-100 pt-4">
              <p className="text-xs font-bold tracking-wider text-neutral-600 uppercase">
                Key Figures Bar (3 Stats)
              </p>
              {draft.about.keyFigures.map((fig, idx) => (
                <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <FieldInput
                    label={`Stat ${idx + 1} Value`}
                    value={fig.value}
                    onChange={(v) => {
                      const next = [...draft.about.keyFigures];
                      next[idx] = { ...fig, value: v };
                      setDraft({ ...draft, about: { ...draft.about, keyFigures: next } });
                    }}
                  />
                  <FieldInput
                    label="Unit"
                    value={fig.unit}
                    onChange={(v) => {
                      const next = [...draft.about.keyFigures];
                      next[idx] = { ...fig, unit: v };
                      setDraft({ ...draft, about: { ...draft.about, keyFigures: next } });
                    }}
                  />
                  <FieldInput
                    label="Label"
                    value={fig.label}
                    onChange={(v) => {
                      const next = [...draft.about.keyFigures];
                      next[idx] = { ...fig, label: v };
                      setDraft({ ...draft, about: { ...draft.about, keyFigures: next } });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              2. Who We Are &amp; Manufacturing Capabilities
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.about.whoWeAreEyebrow}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, whoWeAreEyebrow: v } })
                }
              />
              <FieldInput
                label="Title"
                value={draft.about.whoWeAreTitle}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, whoWeAreTitle: v } })
                }
              />
            </div>
            <FieldTextarea
              label="Paragraphs (one per line)"
              rows={4}
              value={draft.about.whoWeAreParagraphs.join("\n")}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  about: {
                    ...draft.about,
                    whoWeAreParagraphs: v.split("\n").filter(Boolean),
                  },
                })
              }
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <ImagePickerField
                label="Feature Image"
                value={draft.about.whoWeAreImage}
                media={media}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, whoWeAreImage: v } })
                }
              />
              <FieldInput
                label="Image Caption Badge"
                value={draft.about.whoWeAreImageCaption}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    about: { ...draft.about, whoWeAreImageCaption: v },
                  })
                }
              />
            </div>
            <div className="space-y-3 border-t border-neutral-100 pt-4">
              <p className="text-xs font-bold tracking-wider text-neutral-600 uppercase">
                Lamp &amp; Product Capabilities Table
              </p>
              {draft.about.lampVarieties.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <FieldInput
                    label={`Row ${idx + 1} Name`}
                    value={item.name}
                    onChange={(v) => {
                      const next = [...draft.about.lampVarieties];
                      next[idx] = { ...item, name: v };
                      setDraft({ ...draft, about: { ...draft.about, lampVarieties: next } });
                    }}
                  />
                  <FieldInput
                    label="Details"
                    value={item.detail}
                    onChange={(v) => {
                      const next = [...draft.about.lampVarieties];
                      next[idx] = { ...item, detail: v };
                      setDraft({ ...draft, about: { ...draft.about, lampVarieties: next } });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              3. Geological &amp; Historical Legacy Band
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.about.heritageEyebrow}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, heritageEyebrow: v } })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.about.heritageTitle}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, heritageTitle: v } })
                }
              />
            </div>
            <FieldTextarea
              label="Quote / Salarium Note"
              rows={2}
              value={draft.about.heritageQuoteNote}
              onChange={(v) =>
                setDraft({ ...draft, about: { ...draft.about, heritageQuoteNote: v } })
              }
            />
            <FieldTextarea
              label="Heritage Paragraphs (one per line)"
              rows={4}
              value={draft.about.heritageParagraphs.join("\n")}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  about: {
                    ...draft.about,
                    heritageParagraphs: v.split("\n").filter(Boolean),
                  },
                })
              }
            />
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              4. Why Rock Salt &amp; Industrial Applications
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.about.whyRockSaltEyebrow}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, whyRockSaltEyebrow: v } })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.about.whyRockSaltTitle}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, whyRockSaltTitle: v } })
                }
              />
            </div>
            <FieldTextarea
              label="Description"
              value={draft.about.whyRockSaltDescription}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  about: { ...draft.about, whyRockSaltDescription: v },
                })
              }
            />
            <ImagePickerField
              label="Rock Salt Image"
              value={draft.about.whyRockSaltImage}
              media={media}
              onChange={(v) =>
                setDraft({ ...draft, about: { ...draft.about, whyRockSaltImage: v } })
              }
            />
            <FieldInput
              label="Additives Avoided (comma-separated)"
              value={draft.about.additivesAvoided.join(", ")}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  about: {
                    ...draft.about,
                    additivesAvoided: v
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  },
                })
              }
            />
            <div className="space-y-3 border-t border-neutral-100 pt-4">
              <p className="text-xs font-bold tracking-wider text-neutral-600 uppercase">
                4 Application Cards
              </p>
              {draft.about.applications.map((app, idx) => (
                <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <FieldInput
                    label={`Card ${app.index} Title`}
                    value={app.title}
                    onChange={(v) => {
                      const next = [...draft.about.applications];
                      next[idx] = { ...app, title: v };
                      setDraft({ ...draft, about: { ...draft.about, applications: next } });
                    }}
                  />
                  <FieldInput
                    label="Description"
                    value={app.description}
                    onChange={(v) => {
                      const next = [...draft.about.applications];
                      next[idx] = { ...app, description: v };
                      setDraft({ ...draft, about: { ...draft.about, applications: next } });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              5. Showcase Section Header
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.about.showcaseEyebrow}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, showcaseEyebrow: v } })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.about.showcaseTitle}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, showcaseTitle: v } })
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* SALT MINES PAGE — ALL SECTIONS */}
      {tab === "saltMines" && (
        <div className="space-y-6">
          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              1. Hero Banner
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Hero Eyebrow"
                value={draft.saltMines.heroEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, heroEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Hero Title"
                value={draft.saltMines.heroTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, heroTitle: v },
                  })
                }
              />
            </div>
            <FieldTextarea
              label="Hero Subtitle"
              value={draft.saltMines.heroSubtitle}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  saltMines: { ...draft.saltMines, heroSubtitle: v },
                })
              }
            />
            <ImagePickerField
              label="Hero Image"
              value={draft.saltMines.heroImage}
              media={media}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  saltMines: { ...draft.saltMines, heroImage: v },
                })
              }
            />
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              2. Historical Background &amp; Timeline
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.saltMines.historyEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, historyEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.saltMines.historyTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, historyTitle: v },
                  })
                }
              />
            </div>
            {draft.saltMines.timelineEras.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-3 border-t border-neutral-100 pt-3 md:grid-cols-3">
                <FieldInput
                  label={`Era ${idx + 1} Period`}
                  value={item.era}
                  onChange={(v) => {
                    const next = [...draft.saltMines.timelineEras];
                    next[idx] = { ...item, era: v };
                    setDraft({ ...draft, saltMines: { ...draft.saltMines, timelineEras: next } });
                  }}
                />
                <FieldInput
                  label="Title"
                  value={item.title}
                  onChange={(v) => {
                    const next = [...draft.saltMines.timelineEras];
                    next[idx] = { ...item, title: v };
                    setDraft({ ...draft, saltMines: { ...draft.saltMines, timelineEras: next } });
                  }}
                />
                <FieldInput
                  label="Description"
                  value={item.description}
                  onChange={(v) => {
                    const next = [...draft.saltMines.timelineEras];
                    next[idx] = { ...item, description: v };
                    setDraft({ ...draft, saltMines: { ...draft.saltMines, timelineEras: next } });
                  }}
                />
              </div>
            ))}
            <ImagePickerField
              label="Khewra Gorge Feature Image"
              value={draft.saltMines.gorgeImage}
              media={media}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  saltMines: { ...draft.saltMines, gorgeImage: v },
                })
              }
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Image Caption Eyebrow"
                value={draft.saltMines.gorgeCaptionEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, gorgeCaptionEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Image Caption Title"
                value={draft.saltMines.gorgeCaptionTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, gorgeCaptionTitle: v },
                  })
                }
              />
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              3. Geology, 50/50 Conservation &amp; Metrics
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.saltMines.geologyEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, geologyEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.saltMines.geologyTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, geologyTitle: v },
                  })
                }
              />
            </div>
            <FieldTextarea
              label="Geology & Production Description"
              value={draft.saltMines.geologyDescription}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  saltMines: { ...draft.saltMines, geologyDescription: v },
                })
              }
            />
            <ImagePickerField
              label="Geology Section Image"
              value={draft.saltMines.geologyImage}
              media={media}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  saltMines: { ...draft.saltMines, geologyImage: v },
                })
              }
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Conservation Left Label"
                value={draft.saltMines.conservationLabelLeft}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, conservationLabelLeft: v },
                  })
                }
              />
              <FieldInput
                label="Conservation Right Label"
                value={draft.saltMines.conservationLabelRight}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, conservationLabelRight: v },
                  })
                }
              />
            </div>
            <FieldInput
              label="Conservation Note"
              value={draft.saltMines.conservationNote}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  saltMines: { ...draft.saltMines, conservationNote: v },
                })
              }
            />
            <div className="space-y-3 border-t border-neutral-100 pt-4">
              <p className="text-xs font-bold tracking-wider text-neutral-600 uppercase">
                4 Geology Metrics
              </p>
              {draft.saltMines.geologyMetrics.map((m, idx) => (
                <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <FieldInput
                    label={`Metric ${idx + 1} Value`}
                    value={m.value}
                    onChange={(v) => {
                      const next = [...draft.saltMines.geologyMetrics];
                      next[idx] = { ...m, value: v };
                      setDraft({ ...draft, saltMines: { ...draft.saltMines, geologyMetrics: next } });
                    }}
                  />
                  <FieldInput
                    label="Label"
                    value={m.label}
                    onChange={(v) => {
                      const next = [...draft.saltMines.geologyMetrics];
                      next[idx] = { ...m, label: v };
                      setDraft({ ...draft, saltMines: { ...draft.saltMines, geologyMetrics: next } });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              4. 3-Stage Extraction &amp; QC Pipeline
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.saltMines.extractionEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, extractionEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.saltMines.extractionTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    saltMines: { ...draft.saltMines, extractionTitle: v },
                  })
                }
              />
            </div>
            {draft.saltMines.processSteps.map((step, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <FieldInput
                  label={`Step ${step.index} Title`}
                  value={step.title}
                  onChange={(v) => {
                    const next = [...draft.saltMines.processSteps];
                    next[idx] = { ...step, title: v };
                    setDraft({ ...draft, saltMines: { ...draft.saltMines, processSteps: next } });
                  }}
                />
                <FieldInput
                  label="Description"
                  value={step.description}
                  onChange={(v) => {
                    const next = [...draft.saltMines.processSteps];
                    next[idx] = { ...step, description: v };
                    setDraft({ ...draft, saltMines: { ...draft.saltMines, processSteps: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MEDICAL BENEFITS PAGE — ALL SECTIONS */}
      {tab === "medicalBenefits" && (
        <div className="space-y-6">
          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              1. Intro Section
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <FieldInput
                label="Eyebrow"
                value={draft.medicalBenefits.introEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, introEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Title"
                value={draft.medicalBenefits.introTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, introTitle: v },
                  })
                }
              />
              <FieldInput
                label="Title Highlight"
                value={draft.medicalBenefits.introTitleHighlight}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: {
                      ...draft.medicalBenefits,
                      introTitleHighlight: v,
                    },
                  })
                }
              />
            </div>
            <FieldTextarea
              label="Intro Description"
              value={draft.medicalBenefits.introDescription}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  medicalBenefits: { ...draft.medicalBenefits, introDescription: v },
                })
              }
            />
            <FieldTextarea
              label="Bullet Points (one per line)"
              rows={3}
              value={draft.medicalBenefits.introBullets.join("\n")}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  medicalBenefits: {
                    ...draft.medicalBenefits,
                    introBullets: v.split("\n").filter(Boolean),
                  },
                })
              }
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="CTA Button Text"
                value={draft.medicalBenefits.introCtaLabel}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, introCtaLabel: v },
                  })
                }
              />
              <ImagePickerField
                label="Intro Image"
                value={draft.medicalBenefits.introImage}
                media={media}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, introImage: v },
                  })
                }
              />
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              2. 3 Halotherapy Pillars
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.medicalBenefits.pillarsEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, pillarsEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.medicalBenefits.pillarsTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, pillarsTitle: v },
                  })
                }
              />
            </div>
            {draft.medicalBenefits.pillars.map((p, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <FieldInput
                  label={`Pillar ${p.index} Title`}
                  value={p.title}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.pillars];
                    next[idx] = { ...p, title: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, pillars: next },
                    });
                  }}
                />
                <FieldInput
                  label="Description"
                  value={p.description}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.pillars];
                    next[idx] = { ...p, description: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, pillars: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              3. Natural Mineral Composition
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.medicalBenefits.mineralsEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, mineralsEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.medicalBenefits.mineralsTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, mineralsTitle: v },
                  })
                }
              />
            </div>
            <FieldTextarea
              label="Description"
              value={draft.medicalBenefits.mineralsDescription}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  medicalBenefits: { ...draft.medicalBenefits, mineralsDescription: v },
                })
              }
            />
            {draft.medicalBenefits.minerals.map((m, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <FieldInput
                  label="Symbol"
                  value={m.symbol}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.minerals];
                    next[idx] = { ...m, symbol: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, minerals: next },
                    });
                  }}
                />
                <FieldInput
                  label="Name"
                  value={m.name}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.minerals];
                    next[idx] = { ...m, name: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, minerals: next },
                    });
                  }}
                />
                <FieldInput
                  label="Role"
                  value={m.role}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.minerals];
                    next[idx] = { ...m, role: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, minerals: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              4. 10 Benefits of Himalayan Pink Salt Lamps
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.medicalBenefits.lampBenefitsEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, lampBenefitsEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Section Title"
                value={draft.medicalBenefits.lampBenefitsTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, lampBenefitsTitle: v },
                  })
                }
              />
            </div>
            {draft.medicalBenefits.lampBenefits.map((b, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <FieldInput
                  label={`Benefit ${b.num} Title`}
                  value={b.title}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.lampBenefits];
                    next[idx] = { ...b, title: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, lampBenefits: next },
                    });
                  }}
                />
                <FieldInput
                  label="Detail"
                  value={b.detail}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.lampBenefits];
                    next[idx] = { ...b, detail: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, lampBenefits: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              5. Wellness Product Lines (3 Cards)
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Eyebrow"
                value={draft.medicalBenefits.wellnessEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, wellnessEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Heading"
                value={draft.medicalBenefits.wellnessTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    medicalBenefits: { ...draft.medicalBenefits, wellnessTitle: v },
                  })
                }
              />
            </div>
            {draft.medicalBenefits.wellnessLines.map((w, idx) => (
              <div key={idx} className="space-y-3 border-t border-neutral-100 pt-3">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <FieldInput
                    label={`Card ${idx + 1} Title`}
                    value={w.title}
                    onChange={(v) => {
                      const next = [...draft.medicalBenefits.wellnessLines];
                      next[idx] = { ...w, title: v };
                      setDraft({
                        ...draft,
                        medicalBenefits: { ...draft.medicalBenefits, wellnessLines: next },
                      });
                    }}
                  />
                  <FieldInput
                    label="Description"
                    value={w.description}
                    onChange={(v) => {
                      const next = [...draft.medicalBenefits.wellnessLines];
                      next[idx] = { ...w, description: v };
                      setDraft({
                        ...draft,
                        medicalBenefits: { ...draft.medicalBenefits, wellnessLines: next },
                      });
                    }}
                  />
                  <FieldInput
                    label="Link URL"
                    value={w.href}
                    onChange={(v) => {
                      const next = [...draft.medicalBenefits.wellnessLines];
                      next[idx] = { ...w, href: v };
                      setDraft({
                        ...draft,
                        medicalBenefits: { ...draft.medicalBenefits, wellnessLines: next },
                      });
                    }}
                  />
                </div>
                <ImagePickerField
                  label={`Card ${idx + 1} Image`}
                  value={w.image}
                  media={media}
                  onChange={(v) => {
                    const next = [...draft.medicalBenefits.wellnessLines];
                    next[idx] = { ...w, image: v };
                    setDraft({
                      ...draft,
                      medicalBenefits: { ...draft.medicalBenefits, wellnessLines: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PRODUCTS BANNER */}
      {tab === "productsPage" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Banner Eyebrow"
              value={draft.productsPage.heroEyebrow}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  productsPage: { ...draft.productsPage, heroEyebrow: v },
                })
              }
            />
            <FieldInput
              label="Banner Title"
              value={draft.productsPage.heroTitle}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  productsPage: { ...draft.productsPage, heroTitle: v },
                })
              }
            />
          </div>
          <FieldTextarea
            label="Banner Subtitle"
            value={draft.productsPage.heroSubtitle}
            onChange={(v) =>
              setDraft({
                ...draft,
                productsPage: { ...draft.productsPage, heroSubtitle: v },
              })
            }
          />
          <ImagePickerField
            label="Banner Background Image"
            value={draft.productsPage.heroImage}
            media={media}
            onChange={(v) =>
              setDraft({
                ...draft,
                productsPage: { ...draft.productsPage, heroImage: v },
              })
            }
          />
        </div>
      )}

      {/* CONTACT US PAGE — ALL SECTIONS */}
      {tab === "contactPage" && (
        <div className="space-y-6">
          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              1. Hero Banner
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Hero Eyebrow"
                value={draft.contactPage.heroEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    contactPage: { ...draft.contactPage, heroEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Hero Title"
                value={draft.contactPage.heroTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    contactPage: { ...draft.contactPage, heroTitle: v },
                  })
                }
              />
            </div>
            <FieldTextarea
              label="Hero Subtitle"
              value={draft.contactPage.heroSubtitle}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  contactPage: { ...draft.contactPage, heroSubtitle: v },
                })
              }
            />
            <ImagePickerField
              label="Hero Image"
              value={draft.contactPage.heroImage}
              media={media}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  contactPage: { ...draft.contactPage, heroImage: v },
                })
              }
            />
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              2. Packing Info &amp; Export Inquiry Steps
            </h3>
            <FieldInput
              label="Packing Box Title"
              value={draft.contactPage.packingTitle}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  contactPage: { ...draft.contactPage, packingTitle: v },
                })
              }
            />
            <FieldTextarea
              label="Packing Description"
              value={draft.contactPage.packingDescription}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  contactPage: { ...draft.contactPage, packingDescription: v },
                })
              }
            />
            <FieldInput
              label="Process Panel Title"
              value={draft.contactPage.processTitle}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  contactPage: { ...draft.contactPage, processTitle: v },
                })
              }
            />
            {draft.contactPage.processSteps.map((s, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <FieldInput
                  label={`Step ${s.step} Title`}
                  value={s.title}
                  onChange={(v) => {
                    const next = [...draft.contactPage.processSteps];
                    next[idx] = { ...s, title: v };
                    setDraft({
                      ...draft,
                      contactPage: { ...draft.contactPage, processSteps: next },
                    });
                  }}
                />
                <FieldInput
                  label="Detail"
                  value={s.detail}
                  onChange={(v) => {
                    const next = [...draft.contactPage.processSteps];
                    next[idx] = { ...s, detail: v };
                    setDraft({
                      ...draft,
                      contactPage: { ...draft.contactPage, processSteps: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              3. Location Map &amp; Bottom Strip
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <FieldInput
                label="Map Eyebrow"
                value={draft.contactPage.mapEyebrow}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    contactPage: { ...draft.contactPage, mapEyebrow: v },
                  })
                }
              />
              <FieldInput
                label="Map Title"
                value={draft.contactPage.mapTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    contactPage: { ...draft.contactPage, mapTitle: v },
                  })
                }
              />
              <FieldInput
                label="Map Subtitle"
                value={draft.contactPage.mapSubtitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    contactPage: { ...draft.contactPage, mapSubtitle: v },
                  })
                }
              />
            </div>
            <FieldInput
              label="Map Embed URL"
              value={draft.contactPage.mapEmbedUrl}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  contactPage: { ...draft.contactPage, mapEmbedUrl: v },
                })
              }
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Bottom Strip Title"
                value={draft.contactPage.resourcesTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    contactPage: { ...draft.contactPage, resourcesTitle: v },
                  })
                }
              />
              <FieldInput
                label="Bottom Strip Subtitle"
                value={draft.contactPage.resourcesSubtitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    contactPage: { ...draft.contactPage, resourcesSubtitle: v },
                  })
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
