"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-charcoal text-stone-400 py-12 border-t border-stone-800 text-xs mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-8 md:grid-cols-3 items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="brand-serif text-lg font-bold text-gold">
              NACHTIGAL X.T
            </span>
            <span>| Financial Group</span>
          </div>
          <p className="mt-2 text-stone-400">{t.footer.location}</p>
        </div>

        <div className="flex flex-wrap gap-5 md:justify-center">
          <Link href="/xizmatlar" className="hover:text-gold transition-colors">
            {t.nav.services}
          </Link>
          <Link href="/darslar" className="hover:text-gold transition-colors">
            {t.nav.lessons}
          </Link>
          <Link href="/standartlar" className="hover:text-gold transition-colors">
            {t.nav.standards}
          </Link>
          <Link href="/savol-javob" className="hover:text-gold transition-colors">
            {t.nav.qa}
          </Link>
        </div>

        <div className="md:text-right space-y-1.5">
          <div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors font-medium"
            >
              Instagram: {INSTAGRAM_HANDLE} ↗
            </a>
          </div>
          <div>{t.footer.rights}</div>
        </div>
      </div>
    </footer>
  );
}
