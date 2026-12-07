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
                  ? "bg-[#0B4F30] text-white"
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
          className="inline-flex items-center gap-2 bg-[#0B4F30] px-5 py-2 text-xs font-semibold text-white hover:bg-[#083D25] disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Page Content"}</span>
        </button>
      </div>

      {tab === "about" && (
        <div className="space-y-6">
          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              Hero Section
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
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold text-neutral-900">
              Who We Are &amp; Why Rock Salt
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="Who We Are Title"
                value={draft.about.whoWeAreTitle}
                onChange={(v) =>
                  setDraft({ ...draft, about: { ...draft.about, whoWeAreTitle: v } })
                }
              />
              <FieldInput
                label="Why Rock Salt Title"
                value={draft.about.whyRockSaltTitle}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    about: { ...draft.about, whyRockSaltTitle: v },
                  })
                }
              />
            </div>
            <FieldTextarea
              label="Who We Are Paragraphs (one per line)"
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
            <ImagePickerField
              label="Who We Are Image"
              value={draft.about.whoWeAreImage}
              media={media}
              onChange={(v) =>
                setDraft({ ...draft, about: { ...draft.about, whoWeAreImage: v } })
              }
            />
            <FieldTextarea
              label="Why Rock Salt Description"
              value={draft.about.whyRockSaltDescription}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  about: { ...draft.about, whyRockSaltDescription: v },
                })
              }
            />
            <ImagePickerField
              label="Why Rock Salt Image"
              value={draft.about.whyRockSaltImage}
              media={media}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  about: { ...draft.about, whyRockSaltImage: v },
                })
              }
            />
          </div>
        </div>
      )}

      {tab === "saltMines" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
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
        </div>
      )}

      {tab === "medicalBenefits" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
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
          <div className="border-t border-neutral-100 pt-4">
            <FieldInput
              label="10 Lamp Benefits Section Title"
              value={draft.medicalBenefits.lampBenefitsTitle}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  medicalBenefits: {
                    ...draft.medicalBenefits,
                    lampBenefitsTitle: v,
                  },
                })
              }
            />
          </div>
        </div>
      )}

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

      {tab === "contactPage" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
        </div>
      )}
    </div>
  );
}
