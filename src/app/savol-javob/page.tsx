import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import { QaBrowserList } from "@/components/QaBrowserList";
export const metadata: Metadata = {
  title: "Buxgalteriya Savol-Javob (1C, BHMS, QuickBooks, Soliq)",
  description:
    "O‘zbekiston buxgalteriyasi (1C 8.3, QQS, BHMS) va AQSH logistika (QuickBooks Online) bo‘yicha mijozlar va o‘quvchilarning savol-javob platformasi.",
  alternates: {
    canonical: "/savol-javob/",
  },
  openGraph: pageOpenGraph("/savol-javob/", "Buxgalteriya Savol-Javob (1C, BHMS, QuickBooks, Soliq)", "O‘zbekiston buxgalteriyasi (1C 8.3, QQS, BHMS) va AQSH logistika (QuickBooks Online) bo‘yicha mijozlar va o‘quvchilarning savol-javob platformasi."),
};

export default function QaPage() { return <QaBrowserList />; }
