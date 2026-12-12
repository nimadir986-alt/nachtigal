import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { SITE_URL, INSTAGRAM_URL, pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Buxgalteriya xizmatlari, 1C, US GAAP & Darslar | NACHTIGAL X.T",
  description:
    "O‘zbekiston (BHMS/1C 8.3) va AQSH logistika (US GAAP/QuickBooks Online) kompaniyalari uchun professional buxgalteriya xizmatlari, darslar va savol-javob platformasi.",
  alternates: {
    canonical: "/",
  },
  openGraph: pageOpenGraph("/", "Buxgalteriya xizmatlari, 1C, US GAAP & Darslar | NACHTIGAL X.T", "O‘zbekiston (BHMS/1C 8.3) va AQSH logistika (US GAAP/QuickBooks Online) kompaniyalari uchun professional buxgalteriya xizmatlari, darslar va savol-javob platformasi."),
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: "NACHTIGAL X.T Financial Group",
    url: SITE_URL,
    description:
      "O‘zbekiston (BHMS / 1C 8.3) va AQSH logistika (US GAAP / QuickBooks Online) kompaniyalari uchun buxgalteriya autsorsingi, IFRS transformatsiya va moliyaviy ta'lim.",
    areaServed: ["UZ", "US"],
    sameAs: [INSTAGRAM_URL],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tashkent",
      addressCountry: "UZ",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeView />
    </>
  );
}
