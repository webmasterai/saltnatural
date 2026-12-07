"use client";

import { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import type { SiteConfig } from "@/lib/cms/types";
import { FieldInput, FieldTextarea, ImagePickerField, type MediaFile } from "./CmsFields";

interface NavigationFooterEditorProps {
  mode: "navigation" | "footer" | "seo";
  site: SiteConfig;
  media: MediaFile[];
  canEdit: boolean;
  onSave: (nextSite: SiteConfig, label: string) => Promise<void>;
}

export function NavigationFooterEditor({
  mode,
  site,
  media,
  canEdit,
  onSave,
}: NavigationFooterEditorProps) {
  const [draft, setDraft] = useState<SiteConfig>(site);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(
        draft,
        mode === "navigation"
          ? "Header & Navigation"
          : mode === "footer"
            ? "Footer & WhatsApp"
            : "SEO & Metadata"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border border-neutral-200 bg-white p-4">
        <p className="text-sm font-bold text-neutral-900">
          {mode === "navigation"
            ? "Header, Menu & Products Mega Menu"
            : mode === "footer"
              ? "Footer, Contact Details & WhatsApp"
              : "SEO & Metadata"}
        </p>
        <button
          type="button"
          disabled={!canEdit || saving}
          onClick={handleSave}
          className="inline-flex items-center gap-2 bg-[#EF5B3F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B5653A] disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Changes"}</span>
        </button>
      </div>

      {mode === "navigation" && (
        <div className="space-y-6">
          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-bold text-neutral-900">Header Settings</h3>
            <ImagePickerField
              label="Header Logo"
              value={draft.header.logo}
              media={media}
              onChange={(v) =>
                setDraft({ ...draft, header: { ...draft.header, logo: v } })
              }
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldInput
                label="CTA Button Text"
                value={draft.header.ctaLabel}
                onChange={(v) =>
                  setDraft({ ...draft, header: { ...draft.header, ctaLabel: v } })
                }
              />
              <FieldInput
                label="CTA Button Link"
                value={draft.header.ctaHref}
                onChange={(v) =>
                  setDraft({ ...draft, header: { ...draft.header, ctaHref: v } })
                }
              />
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-neutral-900">
                Top Menu Links
              </h3>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    header: {
                      ...draft.header,
                      navItems: [
                        ...draft.header.navItems,
                        { label: "New Link", href: "/" },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 border border-[#EF5B3F] px-3 py-1 text-xs font-semibold text-[#EF5B3F]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Link
              </button>
            </div>
            <div className="space-y-3">
              {draft.header.navItems.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-5">
                    <FieldInput
                      label={`Link ${idx + 1} Label`}
                      value={item.label}
                      onChange={(v) => {
                        const next = [...draft.header.navItems];
                        next[idx] = { ...item, label: v };
                        setDraft({ ...draft, header: { ...draft.header, navItems: next } });
                      }}
                    />
                  </div>
                  <div className="md:col-span-5">
                    <FieldInput
                      label="URL Path"
                      value={item.href}
                      onChange={(v) => {
                        const next = [...draft.header.navItems];
                        next[idx] = { ...item, href: v };
                        setDraft({ ...draft, header: { ...draft.header, navItems: next } });
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 md:col-span-2">
                    <label className="flex items-center gap-1.5 text-xs text-neutral-700">
                      <input
                        type="checkbox"
                        checked={Boolean(item.hasMegaMenu)}
                        onChange={(e) => {
                          const next = [...draft.header.navItems];
                          next[idx] = { ...item, hasMegaMenu: e.target.checked };
                          setDraft({ ...draft, header: { ...draft.header, navItems: next } });
                        }}
                      />
                      Mega
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const next = draft.header.navItems.filter((_, i) => i !== idx);
                        setDraft({ ...draft, header: { ...draft.header, navItems: next } });
                      }}
                      className="p-2 text-red-600 hover:bg-red-50"
                      aria-label="Remove nav link"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-bold text-neutral-900">
              Products Mega Menu Columns
            </h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {draft.header.megaMenuColumns.map((col, cIdx) => (
                <div key={cIdx} className="space-y-3 border border-neutral-200 p-4">
                  <FieldInput
                    label={`Column ${cIdx + 1} Heading`}
                    value={col.heading}
                    onChange={(v) => {
                      const cols = [...draft.header.megaMenuColumns];
                      cols[cIdx] = { ...col, heading: v };
                      setDraft({ ...draft, header: { ...draft.header, megaMenuColumns: cols } });
                    }}
                  />
                  <FieldTextarea
                    label="Links (Label | /url per line)"
                    rows={6}
                    value={col.items.map((i) => `${i.label} | ${i.href}`).join("\n")}
                    onChange={(v) => {
                      const items = v
                        .split("\n")
                        .map((line) => {
                          const [label, href] = line.split("|").map((s) => s.trim());
                          return label ? { label, href: href || "/products" } : null;
                        })
                        .filter((x): x is { label: string; href: string } => Boolean(x));
                      const cols = [...draft.header.megaMenuColumns];
                      cols[cIdx] = { ...col, items };
                      setDraft({ ...draft, header: { ...draft.header, megaMenuColumns: cols } });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === "footer" && (
        <div className="space-y-6">
          <div className="space-y-4 border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-bold text-neutral-900">
              Footer Brand &amp; Copyright
            </h3>
            <ImagePickerField
              label="Footer Logo"
              value={draft.footer.logo}
              media={media}
              onChange={(v) =>
                setDraft({ ...draft, footer: { ...draft.footer, logo: v } })
              }
            />
            <FieldTextarea
              label="Company Introduction"
              value={draft.footer.description}
              onChange={(v) =>
                setDraft({ ...draft, footer: { ...draft.footer, description: v } })
              }
            />
            <FieldInput
              label="Copyright Text (year is automatic)"
              value={draft.footer.copyrightText}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  footer: { ...draft.footer, copyrightText: v },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4 border border-neutral-200 bg-white p-6">
              <h3 className="text-sm font-bold text-neutral-900">Contact Us Info</h3>
              <FieldInput
                label="Mobile 1"
                value={draft.footer.contact.mob1}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
                      contact: { ...draft.footer.contact, mob1: v },
                    },
                  })
                }
              />
              <FieldInput
                label="Mobile 2"
                value={draft.footer.contact.mob2}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
                      contact: { ...draft.footer.contact, mob2: v },
                    },
                  })
                }
              />
              <FieldInput
                label="Managing Director (MD)"
                value={draft.footer.contact.md}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
                      contact: { ...draft.footer.contact, md: v },
                    },
                  })
                }
              />
              <FieldInput
                label="Info Email"
                value={draft.footer.contact.infoEmail}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
                      contact: { ...draft.footer.contact, infoEmail: v },
                    },
                  })
                }
              />
              <FieldInput
                label="Secondary Email"
                value={draft.footer.contact.personalEmail}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
                      contact: { ...draft.footer.contact, personalEmail: v },
                    },
                  })
                }
              />
            </div>

            <div className="space-y-4 border border-neutral-200 bg-white p-6">
              <h3 className="text-sm font-bold text-neutral-900">
                Head Office &amp; WhatsApp
              </h3>
              <FieldInput
                label="Company Name"
                value={draft.footer.headOffice.companyName}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
                      headOffice: { ...draft.footer.headOffice, companyName: v },
                    },
                  })
                }
              />
              <FieldInput
                label="Address"
                value={draft.footer.headOffice.address}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
                      headOffice: { ...draft.footer.headOffice, address: v },
                    },
                  })
                }
              />
              <div className="grid grid-cols-2 gap-3">
                <FieldInput
                  label="Phone"
                  value={draft.footer.headOffice.phone}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      footer: {
                        ...draft.footer,
                        headOffice: { ...draft.footer.headOffice, phone: v },
                      },
                    })
                  }
                />
                <FieldInput
                  label="Fax"
                  value={draft.footer.headOffice.fax}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      footer: {
                        ...draft.footer,
                        headOffice: { ...draft.footer.headOffice, fax: v },
                      },
                    })
                  }
                />
              </div>

              <div className="border-t border-neutral-100 pt-4">
                <label className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-700 uppercase">
                  <input
                    type="checkbox"
                    checked={draft.whatsapp.enabled}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        whatsapp: { ...draft.whatsapp, enabled: e.target.checked },
                      })
                    }
                  />
                  Enable Floating WhatsApp Button
                </label>
                <FieldInput
                  label="WhatsApp Number (digits with country code)"
                  value={draft.whatsapp.number}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      whatsapp: { ...draft.whatsapp, number: v },
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "seo" && (
        <div className="space-y-4 border border-neutral-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Site Name"
              value={draft.seo.siteName}
              onChange={(v) =>
                setDraft({ ...draft, seo: { ...draft.seo, siteName: v } })
              }
            />
            <FieldInput
              label="Title Template"
              value={draft.seo.titleTemplate}
              onChange={(v) =>
                setDraft({ ...draft, seo: { ...draft.seo, titleTemplate: v } })
              }
            />
          </div>
          <FieldInput
            label="Default Homepage Title"
            value={draft.seo.defaultTitle}
            onChange={(v) =>
              setDraft({ ...draft, seo: { ...draft.seo, defaultTitle: v } })
            }
          />
          <FieldTextarea
            label="Default Meta Description"
            rows={3}
            value={draft.seo.defaultDescription}
            onChange={(v) =>
              setDraft({
                ...draft,
                seo: { ...draft.seo, defaultDescription: v },
              })
            }
          />
        </div>
      )}
    </div>
  );
}
