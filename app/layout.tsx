import type { Metadata, Viewport } from "next";
import { Archivo, Noto_Nastaliq_Urdu, Public_Sans } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JsonLd from "@/components/JsonLd";
import { LangProvider } from "@/components/LangProvider";
import PlaceholderLinks from "@/components/PlaceholderLinks";
import { site } from "@/data/site";
import { localBusinessJsonLd, targetKeywords } from "@/lib/seo";

/** Headings. A plain grotesque with the weight of shop signage. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

/** Body. */
const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * Urdu. Nastaliq is a heavy face, so it is not preloaded — English visitors
 * never pay for it, and it swaps in when the toggle is used.
 */
const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Rehmat Autos: Genuine Japanese Auto Parts, Bilal Ganj, Lahore",
    template: "%s | Rehmat Autos",
  },
  description:
    "Genuine Japanese used engine and suspension parts in Bilal Ganj, Lahore. Honda, Toyota, Suzuki, Daihatsu and Nissan, 660cc to 1800cc, 2005 to 2025. Engine swaps at our own workshop. WhatsApp for prices.",
  keywords: targetKeywords,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_PK",
    url: site.url,
    title: "Rehmat Autos: Genuine Japanese Auto Parts, Bilal Ganj, Lahore",
    description:
      "Genuine Japanese used engine and suspension parts. Honda, Toyota, Suzuki, Daihatsu, Nissan. 660cc–1800cc. Engine swaps on-site in Lahore.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rehmat Autos: Genuine Japanese Auto Parts, Lahore",
    description:
      "Genuine Japanese used engine and suspension parts in Bilal Ganj, Lahore. Engine swaps on-site.",
  },
  // Closed while the demo is unreviewed. See the note in app/robots.ts:
  // this, robots.ts and the vercel.json header all flip together.
  robots: { index: false, follow: false },
  category: "automotive",
};

export const viewport: Viewport = {
  themeColor: "#1b2a4a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${archivo.variable} ${publicSans.variable} ${nastaliq.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={localBusinessJsonLd()} />
        <LangProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
          <PlaceholderLinks />
        </LangProvider>
      </body>
    </html>
  );
}
