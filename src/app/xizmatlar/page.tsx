import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import { ServicesView } from "@/components/ServicesView";

export const metadata: Metadata = {
  title: "Buxgalteriya Xizmatlari (BHMS, 1C 8.3, US GAAP, QuickBooks)",
  description:
    "O‘zbekiston MChJ va YaTTlari uchun 1C 8.3 buxgalteriya autsorsingi, soliq hisobotlari hamda AQSH logistika (US Trucking) kompaniyalari uchun QuickBooks Online xizmatlari.",
  keywords: [
    "buxgalteriya xizmatlari Toshkent",
    "1C buxgalteriya autsorsing",
    "QuickBooks Online US Trucking",
    "IFRS transformatsiya",
  ],
  alternates: {
    canonical: "/xizmatlar/",
  },
  openGraph: pageOpenGraph("/xizmatlar/", "Buxgalteriya Xizmatlari (BHMS, 1C 8.3, US GAAP, QuickBooks)", "O‘zbekiston MChJ va YaTTlari uchun 1C 8.3 buxgalteriya autsorsingi, soliq hisobotlari hamda AQSH logistika (US Trucking) kompaniyalari uchun QuickBooks Online xizmatlari."),
};

export default function ServicesPage() {
  return <ServicesView />;
}
