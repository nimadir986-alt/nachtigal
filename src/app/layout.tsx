import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AiAssistant } from "@/components/AiAssistant";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Buxgalteriya xizmatlari, 1C, US GAAP & Darslar`,
    template: "%s | NACHTIGAL X.T Financial Group",
  },
  description:
    "O‘zbekiston kompaniyalari uchun professional buxgalteriya xizmatlari (BHMS, 1C 8.3, soliq hisobi), AQSH logistika (US Trucking / QuickBooks Online) va amaliy buxgalteriya darslari hamda savol-javob platformasi.",
  keywords: [
    "buxgalteriya",
    "buxgalteriya xizmatlari",
    "buxgalteriya darslari",
    "1C 8.3 buxgalteriya",
    "BHMS",
    "US GAAP",
    "QuickBooks Online",
    "US Trucking bookkeeping",
    "IFRS transformatsiya",
    "Nachtigal Financial Group",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "NACHTIGAL X.T Financial Group",
    title: "NACHTIGAL X.T | Buxgalteriya Xizmatlari, US GAAP & Academy",
    description:
      "BHMS (1C), US GAAP (QuickBooks Online) va IFRS bo‘yicha professional buxgalteriya autsorsingi, darslar va ekspertlar bilan savol-javob.",
    locale: "uz_UZ",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-burgundy selection:text-gold-light">
        <LanguageProvider initialLang="uz">
          <Navbar initialUser={null} />
          <main className="flex-1">{children}</main>
          <Footer />
          <AiAssistant />
        </LanguageProvider>
      </body>
    </html>
  );
}
