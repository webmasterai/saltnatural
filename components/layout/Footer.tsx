import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const QUICK_LINKS = [
  { label: "Rock Salt", href: "/products?category=rock-salt" },
  { label: "Natural Salt", href: "/products" },
  { label: "Black Color Salt", href: "/products?category=black-salt" },
  { label: "Salt Mines", href: "/salt-mines" },
  { label: "Medical Benefits", href: "/medical-benefits" },
];

const BOTTOM_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#141414] text-neutral-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Column 1: Brand & Intro */}
        <div>
          <Link href="/" className="inline-block bg-white px-3 py-2">
            <Image
              src="/images/natural-salt-logo.png"
              alt="Natural Salt"
              width={105}
              height={61}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            We introduce ourselves as a leading manufacturer and worldwide
            exporter of Himalayan salt &amp; salt products such as natural
            lamps, crafted lamps, natural &amp; crafted salt lumps, granulated
            salt, etc.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 divide-y divide-neutral-800 text-sm">
            {QUICK_LINKS.map((link) => (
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

        {/* Column 3: Contact Us */}
        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <span className="font-semibold text-white">Mob: </span>
              <a
                href="tel:+923007674041"
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                +92-300-7674041
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">Mob: </span>
              <a
                href="tel:+923332228221"
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                +92 333 222 8221
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">MD: </span>
              <span>Mian Kabir Ahmad</span>
            </li>
            <li>
              <span className="font-semibold text-white">Info: </span>
              <a
                href="mailto:info@saltnatural.com"
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                info@saltnatural.com
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">Email: </span>
              <a
                href="mailto:miankabirahmad@gmail.com"
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                miankabirahmad@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Head Office */}
        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Head Office
          </h3>
          <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
            <p className="font-semibold text-white">Mian Kabir International</p>
            <p className="text-neutral-300">
              Karimia Building Khewra (Distt. Jhelum), Pakistan.
            </p>
            <p>
              <span className="font-semibold text-white">Phone: </span>
              <a
                href="tel:+92544231147"
                className="text-neutral-300 transition-colors hover:text-[#EF5B3F]"
              >
                +92-544-231147
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">Fax: </span>
              <span>+92-544-231616</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-neutral-800 bg-[#222222] px-4 py-4 text-xs font-medium text-neutral-300 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Natural Salt. All Rights Reserved.</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            {BOTTOM_LINKS.map((link) => (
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
