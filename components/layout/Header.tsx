"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import type { SiteConfig } from "@/lib/cms/types";
import { MobileMenu } from "./MobileMenu";

interface HeaderProps {
  header: SiteConfig["header"];
}

export function Header({ header }: HeaderProps) {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMegaOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setMegaOpen(false)}
        className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-xs"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center focus-visible:outline-3 focus-visible:outline-[#EF5B3F] focus-visible:outline-offset-4"
          >
            <Image
              src={header.logo}
              alt={header.logoAlt}
              width={105}
              height={61}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {header.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.includes("#")
                    ? false
                    : pathname.startsWith(item.href);

              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => setMegaOpen(true)}
                    className="flex items-center"
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      className={`relative inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isActive || megaOpen
                          ? "text-[#EF5B3F]"
                          : "text-[#2B2B2B] hover:text-[#EF5B3F]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                      {isActive && (
                        <span
                          className="absolute inset-x-3.5 bottom-0.5 h-0.5 bg-[#EF5B3F]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#EF5B3F]"
                      : "text-[#2B2B2B] hover:text-[#EF5B3F]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-3.5 bottom-0.5 h-0.5 bg-[#EF5B3F]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={header.ctaHref}
              className="hidden items-center gap-2 bg-[#EF5B3F] px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#B5653A] sm:inline-flex"
            >
              <span>{header.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center justify-center p-2 text-[#2B2B2B] hover:bg-[#EDEDED] lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full-Width Modern Products Mega Menu */}
        {megaOpen && (
          <div
            className="absolute inset-x-0 top-full z-50 hidden border-t border-b border-neutral-200 bg-white shadow-xl lg:block"
            role="region"
            aria-label="Products catalog menu"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
              <div className="col-span-8 grid grid-cols-3 gap-8">
                {header.megaMenuColumns.map((col) => (
                  <div key={col.heading}>
                    <h3 className="border-b border-neutral-200 pb-2.5 text-xs font-bold tracking-[0.14em] text-[#B5653A] uppercase">
                      {col.heading}
                    </h3>
                    <ul className="mt-3 space-y-1.5">
                      {col.items.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            onClick={() => setMegaOpen(false)}
                            className="group flex items-center justify-between py-1.5 text-sm font-medium text-[#2B2B2B] transition-colors hover:text-[#EF5B3F]"
                          >
                            <span>{link.label}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="col-span-4 flex flex-col justify-between bg-[#141414] p-6 text-white">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase">
                    {header.megaMenuSpotlight.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold text-white">
                    {header.megaMenuSpotlight.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                    {header.megaMenuSpotlight.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href={header.megaMenuSpotlight.primaryCtaHref}
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex items-center justify-between bg-[#EF5B3F] px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#B5653A]"
                  >
                    <span>{header.megaMenuSpotlight.primaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={header.megaMenuSpotlight.secondaryCtaHref}
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex items-center justify-between border border-white/30 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-white hover:bg-white/10"
                  >
                    <span>{header.megaMenuSpotlight.secondaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
        header={header}
      />
    </>
  );
}
