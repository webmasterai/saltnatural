"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, X, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/lib/data";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const [expandedLabel, setExpandedLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-[#141414]/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <nav className="fixed inset-y-0 right-0 flex h-dvh w-full max-w-[85vw] flex-col bg-white shadow-xl sm:max-w-xs">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5">
          <Image
            src="/images/natural-salt-logo.png"
            alt="Natural Salt"
            width={105}
            height={61}
            className="h-10 w-auto object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#2B2B2B] hover:bg-[#EDEDED]"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="flex-1 divide-y divide-neutral-100 overflow-y-auto px-4 py-3">
          {NAV_ITEMS.map((item) => {
            const isExpanded = expandedLabel === item.label;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href.includes("#")
                  ? false
                  : pathname.startsWith(item.href);

            const hasSubmenu = Boolean(item.megaMenu || item.children);

            return (
              <li key={item.label} className="py-1.5">
                {hasSubmenu ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex-1 px-2 py-2 text-sm font-semibold ${
                          isActive ? "text-[#EF5B3F]" : "text-[#2B2B2B]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedLabel(isExpanded ? null : item.label)
                        }
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-2 text-[#777777] hover:bg-[#EDEDED]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isExpanded && item.megaMenu && (
                      <div className="mt-1 space-y-3 border-l-2 border-[#FFF0E9] pl-4">
                        {item.megaMenu.map((col) => (
                          <div key={col.heading}>
                            <p className="px-2 py-1 text-[11px] font-bold tracking-wider text-[#B5653A] uppercase">
                              {col.heading}
                            </p>
                            <ul className="space-y-0.5">
                              {col.items.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={onClose}
                                    className="block px-2 py-1.5 text-sm text-[#777777] hover:bg-[#FFF0E9] hover:text-[#EF5B3F]"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`block px-2 py-2 text-sm font-semibold ${
                      isActive ? "text-[#EF5B3F]" : "text-[#2B2B2B]"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="border-t border-neutral-200 p-4">
          <Link
            href="/contact#inquiry"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 bg-[#EF5B3F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B5653A]"
          >
            <span>Inquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </div>
  );
}
