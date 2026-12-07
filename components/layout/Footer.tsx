import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { SiteConfig } from "@/lib/cms/types";

interface FooterProps {
  footer: SiteConfig["footer"];
}

export function Footer({ footer }: FooterProps) {
  return (
    <footer className="bg-[#141414] text-neutral-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="inline-block bg-white px-3 py-2">
            <Image
              src={footer.logo}
              alt="Natural Salt"
              width={105}
              height={61}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            {footer.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 divide-y divide-neutral-800 text-sm">
            {footer.quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 py-2.5 text-neutral-300 transition-colors hover:text-[#EF5B3F]"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#EF5B3F]" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <span className="font-semibold text-white">Mob: </span>
              <a
                href={`tel:${footer.contact.mob1.replace(/[^+\d]/g, "")}`}
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                {footer.contact.mob1}
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">Mob: </span>
              <a
                href={`tel:${footer.contact.mob2.replace(/[^+\d]/g, "")}`}
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                {footer.contact.mob2}
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">MD: </span>
              <span>{footer.contact.md}</span>
            </li>
            <li>
              <span className="font-semibold text-white">Info: </span>
              <a
                href={`mailto:${footer.contact.infoEmail}`}
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                {footer.contact.infoEmail}
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">Email: </span>
              <a
                href={`mailto:${footer.contact.personalEmail}`}
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                {footer.contact.personalEmail}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Head Office
          </h3>
          <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
            <p className="font-semibold text-white">{footer.headOffice.companyName}</p>
            <p className="text-neutral-300">{footer.headOffice.address}</p>
            <p>
              <span className="font-semibold text-white">Phone: </span>
              <a
                href={`tel:${footer.headOffice.phone.replace(/[^+\d]/g, "")}`}
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                {footer.headOffice.phone}
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">Fax: </span>
              <span>{footer.headOffice.fax}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 bg-[#222222] px-4 py-4 text-xs font-medium text-neutral-300 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {footer.copyrightText}
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            {footer.bottomLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
