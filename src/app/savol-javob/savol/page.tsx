import type { Metadata } from "next";
import { QaBrowserDetail } from "@/components/QaBrowserDetail";
export const metadata: Metadata = { title: "Savol-javob", robots: { index: false, follow: false } };
export default function Page() { return <QaBrowserDetail />; }
