"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { SiteConfig } from "@/lib/cms/types";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

interface SiteChromeProps {
  site: SiteConfig;
  children: ReactNode;
}

export function SiteChrome({ site, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header header={site.header} />
      <main className="flex-1">{children}</main>
      <Footer footer={site.footer} />
      <WhatsAppButton whatsapp={site.whatsapp} />
    </div>
  );
}
