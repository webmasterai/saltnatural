import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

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

export const metadata: Metadata = {
  title: {
    default: "Natural Salt | Pure Himalayan Salt for the World",
    template: "%s | Natural Salt",
  },
  description:
    "Natural Salt is an international Himalayan salt manufacturer and exporter sourcing pure rock salt, crystal white table salt, salt lamps, bath salts, and private-label solutions from Khewra Mines.",
  openGraph: {
    title: "Natural Salt | Pure Himalayan Salt for the World",
    description:
      "International Himalayan salt manufacturer and exporter from Khewra Mines — rock salt, table salt, salt lamps, bath & spa salt, private label, and animal lick salt.",
    type: "website",
    locale: "en_US",
    siteName: "Natural Salt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-[#777777] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
