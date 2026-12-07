"use client";

import { useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";

export interface MediaFile {
  name: string;
  url: string;
  size: number;
  modifiedAt: string;
}

export function FieldInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold tracking-wider text-neutral-600 uppercase">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#EF5B3F] focus:outline-none"
      />
    </div>
  );
}

export function FieldTextarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold tracking-wider text-neutral-600 uppercase">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#EF5B3F] focus:outline-none"
      />
    </div>
  );
}

export function ImagePickerField({
  label,
  value,
  onChange,
  media,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  media: MediaFile[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <label className="mb-1 block text-xs font-semibold tracking-wider text-neutral-600 uppercase">
        {label}
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <div className="h-10 w-14 shrink-0 overflow-hidden border border-neutral-200 bg-neutral-100">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : null}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-[180px] flex-1 border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#EF5B3F] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 border border-[#EF5B3F] bg-white px-3 py-2 text-xs font-semibold text-[#EF5B3F] hover:bg-[#EF5B3F] hover:text-white"
        >
          <ImageIcon className="h-3.5 w-3.5" />
          <span>Choose Image</span>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col border border-neutral-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5">
              <h3 className="text-sm font-bold text-neutral-900">
                Select Image from Media Library
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-neutral-500 hover:text-neutral-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 overflow-y-auto p-5 sm:grid-cols-4">
              {media.map((file) => (
                <button
                  key={file.name}
                  type="button"
                  onClick={() => {
                    onChange(file.url);
                    setOpen(false);
                  }}
                  className={`group overflow-hidden border text-left transition-all ${
                    value === file.url
                      ? "border-2 border-[#EF5B3F]"
                      : "border-neutral-200 hover:border-[#EF5B3F]"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={file.url}
                      alt={file.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="truncate px-2 py-1.5 text-[11px] font-medium text-neutral-700">
                    {file.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
