import type { Metadata } from "next";
import { LessonsView } from "@/components/LessonsView";

export const metadata: Metadata = {
  title: "Buxgalteriya Darslari (1C 8.3, Financial Accounting, QuickBooks, IFRS)",
  description:
    "Moliyaviy hisob (FA), 1C 8.3 provodkalari, US Trucking QuickBooks Online faktoring va IFRS asoslari bo‘yicha modullarga bo‘lingan amaliy darslar.",
  keywords: [
    "buxgalteriya darslari",
    "1C 8.3 darslar",
    "QuickBooks Online darslari",
    "moliyaviy hisob asoslari",
  ],
  alternates: {
    canonical: "/darslar/",
  },
};

export default function LessonsPage() {
  return <LessonsView />;
}
