import type { Metadata } from "next";
import { StandardsView } from "@/components/StandardsView";
import { STANDARDS_FAQ } from "@/data/standards";

export const metadata: Metadata = {
  title: "BHMS, US GAAP va IFRS Standartlari Farqi",
  description:
    "O‘zbekiston BHMS (1C), AQSH US GAAP (QuickBooks Online) va xalqaro IFRS standartlari o‘rtasidagi asosiy farqlar, FIFO/LIFO va debitorlik qarzlari tahlili.",
  alternates: {
    canonical: "/standartlar/",
  },
};

export default function StandardsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: STANDARDS_FAQ.uz.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <StandardsView />
    </>
  );
}
