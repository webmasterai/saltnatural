"use client";

import { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import type { ProductGroup, ProductItem } from "@/lib/data";
import { FieldInput, FieldTextarea, ImagePickerField, type MediaFile } from "./CmsFields";

interface ProductsEditorProps {
  products: ProductItem[];
  media: MediaFile[];
  canEdit: boolean;
  onSave: (nextProducts: ProductItem[], label: string) => Promise<void>;
}

const GROUPS: { id: ProductGroup; label: string }[] = [
  { id: "edible-mineral", label: "Edible & Mineral Salts" },
  { id: "lamps-decor", label: "Salt Lamps & Décor" },
  { id: "wellness-spa", label: "Wellness, Spa & Livestock" },
  { id: "livestock-oem", label: "Livestock" },
];

export function ProductsEditor({
  products,
  media,
  canEdit,
  onSave,
}: ProductsEditorProps) {
  const [draft, setDraft] = useState<ProductItem[]>(products);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [saving, setSaving] = useState(false);

  const active = draft[selectedIdx] ?? draft[0];

  const updateActive = (patch: Partial<ProductItem>) => {
    setDraft((prev) =>
      prev.map((item, idx) => (idx === selectedIdx ? { ...item, ...patch } : item))
    );
  };

  const handleAdd = () => {
    const newItem: ProductItem = {
      slug: `new-salt-product-${Date.now()}`,
      categoryKey: `new-product-${Date.now()}`,
      group: "edible-mineral",
      groupLabel: "Edible & Mineral Salts",
      title: "New Himalayan Salt Product",
      shortDescription: "Short summary for cards.",
      fullDescription: "Detailed export description for the catalog page.",
      image: media[0]?.url || "/images/himalayan-rock-salt-dark-pink-raw.jpg",
      alt: "New Himalayan salt product",
      applications: ["Culinary seasoning"],
      packagingOptions: ["25 kg PP/Kraft bags"],
      grades: ["Fine", "Coarse"],
    };
    const next = [newItem, ...draft];
    setDraft(next);
    setSelectedIdx(0);
  };

  const handleDelete = (idx: number) => {
    if (draft.length <= 1) return;
    const next = draft.filter((_, i) => i !== idx);
    setDraft(next);
    setSelectedIdx(Math.max(0, idx - 1));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(draft, `Updated products (${draft.length} items)`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-3 border border-neutral-200 bg-white p-4 lg:col-span-4">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 className="text-sm font-bold text-neutral-900">
            Products ({draft.length})
          </h3>
          <button
            type="button"
            disabled={!canEdit}
            onClick={handleAdd}
            className="inline-flex items-center gap-1 bg-[#EF5B3F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B5653A] disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Product</span>
          </button>
        </div>

        <div className="max-h-[600px] space-y-1.5 overflow-y-auto pr-1">
          {draft.map((item, idx) => (
            <button
              key={item.slug + idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`flex w-full items-center gap-3 border p-2.5 text-left transition-colors ${
                idx === selectedIdx
                  ? "border-[#EF5B3F] bg-[#EF5B3F]/5"
                  : "border-neutral-200 hover:bg-neutral-50"
              }`}
            >
              <div className="h-10 w-12 shrink-0 overflow-hidden bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-neutral-900">
                  {item.title}
                </p>
                <p className="truncate text-[11px] text-neutral-500">
                  {item.groupLabel}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="space-y-5 border border-neutral-200 bg-white p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
            <h3 className="text-base font-bold text-neutral-900">
              Edit: {active.title}
            </h3>
            <div className="flex items-center gap-2">
              {draft.length > 1 && (
                <button
                  type="button"
                  disabled={!canEdit}
                  onClick={() => handleDelete(selectedIdx)}
                  className="inline-flex items-center gap-1 border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              )}
              <button
                type="button"
                disabled={!canEdit || saving}
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 bg-[#EF5B3F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B5653A] disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Saving..." : "Save All Products"}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldInput
              label="Product Title"
              value={active.title}
              onChange={(v) => updateActive({ title: v })}
            />
            <FieldInput
              label="URL Slug"
              value={active.slug}
              onChange={(v) => updateActive({ slug: v })}
            />
            <FieldInput
              label="Category Key (Filter Param)"
              value={active.categoryKey}
              onChange={(v) => updateActive({ categoryKey: v })}
            />
            <div>
              <label className="mb-1 block text-xs font-semibold tracking-wider text-neutral-600 uppercase">
                Category Group
              </label>
              <select
                value={active.group}
                onChange={(e) => {
                  const g = e.target.value as ProductGroup;
                  const found = GROUPS.find((x) => x.id === g);
                  updateActive({
                    group: g,
                    groupLabel: found?.label || active.groupLabel,
                  });
                }}
                className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#EF5B3F] focus:outline-none"
              >
                {GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <FieldInput
            label="Short Description"
            value={active.shortDescription}
            onChange={(v) => updateActive({ shortDescription: v })}
          />

          <FieldTextarea
            label="Full Description"
            rows={3}
            value={active.fullDescription}
            onChange={(v) => updateActive({ fullDescription: v })}
          />

          <ImagePickerField
            label="Product Image"
            value={active.image}
            media={media}
            onChange={(v) => updateActive({ image: v })}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <FieldTextarea
              label="Grades (one per line)"
              rows={3}
              value={active.grades.join("\n")}
              onChange={(v) =>
                updateActive({
                  grades: v
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
            <FieldTextarea
              label="Packaging (one per line)"
              rows={3}
              value={active.packagingOptions.join("\n")}
              onChange={(v) =>
                updateActive({
                  packagingOptions: v
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
            <FieldTextarea
              label="Applications (one per line)"
              rows={3}
              value={active.applications.join("\n")}
              onChange={(v) =>
                updateActive({
                  applications: v
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
