import type { Metadata } from "next";

// Kirish sahifasi qidiruvdan chiqariladi. robots.txt da yopilmagan: Google noindex ni o'qiy olishi kerak.
export const metadata: Metadata = {
  title: "Kirish",
  alternates: { canonical: "/kirish/" },
  robots: { index: false, follow: true },
};

export default function KirishLayout({ children }: { children: React.ReactNode }) {
  return children;
}
