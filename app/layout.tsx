import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/cms/store";
import { SiteChrome } from "@/components/layout/SiteChrome";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteConfig();
  return {
    title: {
      default: site.seo.defaultTitle,
      template: site.seo.titleTemplate,
    },
    description: site.seo.defaultDescription,
    openGraph: {
      title: site.seo.defaultTitle,
      description: site.seo.defaultDescription,
      type: "website",
      locale: "en_US",
      siteName: site.seo.siteName,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSiteConfig();

  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="bg-white font-sans text-[#777777] antialiased">
        <SiteChrome site={site}>{children}</SiteChrome>
      </body>
    </html>
  );
}
