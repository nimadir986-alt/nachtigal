"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { STANDARDS_FAQ, STANDARDS_ROWS } from "@/data/standards";

export function StandardsView() {
  const { lang } = useLanguage();

  return (
    <div className="pb-20">
      <section className="burgundy-gradient text-ivory py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            {lang === "uz" ? "Standartlar qiyosiy tahlili" : "Standards Comparison"}
          </span>
          <h1 className="brand-serif text-4xl sm:text-5xl font-bold text-white max-w-3xl">
            {lang === "uz"
              ? "BHMS, US GAAP va IFRS: Asosiy farqlar nimada?"
              : "NAS (BHMS), US GAAP & IFRS: Key Differences"}
          </h1>
          <p className="text-stone-200/90 max-w-2xl text-sm sm:text-base">
            {lang === "uz"
              ? "O‘zbekiston milliy buxgalteriya standartlari, AQSH US GAAP va xalqaro IFRS tizimlarining amaliy farqlarini bitta jadvalda ko‘ring."
              : "Compare Uzbekistan National Accounting Standards, US GAAP, and IFRS across software, inventory, bad debt, and reporting goals."}
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12">
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="burgundy-gradient text-ivory">
                <th className="p-4 font-semibold">
                  {lang === "uz" ? "Mezon" : "Criteria"}
                </th>
                <th className="p-4 font-semibold">O‘zbekiston (BHMS)</th>
                <th className="p-4 font-semibold text-gold-light">
                  AQSH (US GAAP)
                </th>
                <th className="p-4 font-semibold">Xalqaro (IFRS / MHXS)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-stone-700">
              {STANDARDS_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-50/70">
                  <td className="p-4 font-semibold text-charcoal">
                    {row.criteria[lang]}
                  </td>
                  <td className="p-4">{row.bhms[lang]}</td>
                  <td className="p-4 font-medium text-burgundy">
                    {row.gaap[lang]}
                  </td>
                  <td className="p-4">{row.ifrs[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14">
        <h2 className="brand-serif text-3xl font-bold text-charcoal mb-6">
          {lang === "uz" ? "Ko‘p beriladigan savollar" : "Frequently Asked Questions"}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {STANDARDS_FAQ[lang].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-stone-200 p-6 space-y-2.5"
            >
              <h3 className="brand-serif text-xl font-bold text-burgundy">
                {item.q}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/savol-javob"
            className="inline-flex items-center px-6 py-3.5 rounded-full burgundy-gradient text-gold-light text-sm font-bold hover:opacity-95 transition-opacity"
          >
            {lang === "uz"
              ? "O‘z savolingizni Savol-Javob bo‘limida bering →"
              : "Ask your own question in Q&A →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
