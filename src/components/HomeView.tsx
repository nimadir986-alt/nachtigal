"use client";

import Link from "next/link";
import { Briefcase, BookOpen, MessageSquareText, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { LESSONS } from "@/data/lessons";
import { ConsultationForm } from "./ConsultationForm";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site";

export function HomeView() {
  const { lang, t } = useLanguage();
  const h = t.home;
  const featuredLessons = LESSONS.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden burgundy-gradient text-ivory py-16 sm:py-24">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#C5A059 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-gold/40 text-gold-light text-xs font-medium tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span>{h.badge}</span>
            </div>

            <h1 className="brand-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-white">
              {h.titleStart}{" "}
              <span className="text-gold italic">{h.titleHighlight}</span>
            </h1>

            <p className="text-stone-200/90 text-base sm:text-lg leading-relaxed max-w-2xl">
              {h.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/xizmatlar"
                className="px-6 py-3.5 rounded-full bg-gold text-burgundy-dark font-bold text-sm tracking-wide hover:bg-gold-light transition-colors shadow-lg"
              >
                {h.btnClient}
              </Link>
              <Link
                href="/darslar"
                className="px-6 py-3.5 rounded-full border border-gold/50 text-ivory font-medium text-sm hover:bg-white/10 transition-colors"
              >
                {h.btnLessons}
              </Link>
              <Link
                href="/savol-javob"
                className="px-5 py-3.5 rounded-full bg-white/10 text-gold-light font-medium text-sm hover:bg-white/15 transition-colors"
              >
                {h.btnQA}
              </Link>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-gold/20 max-w-lg">
              <div>
                <div className="brand-serif text-2xl sm:text-3xl font-bold text-gold">
                  BHMS & 1C
                </div>
                <div className="text-xs text-stone-300 mt-0.5">{h.stat1Label}</div>
              </div>
              <div>
                <div className="brand-serif text-2xl sm:text-3xl font-bold text-gold">
                  US GAAP
                </div>
                <div className="text-xs text-stone-300 mt-0.5">{h.stat2Label}</div>
              </div>
              <div>
                <div className="brand-serif text-2xl sm:text-3xl font-bold text-gold">
                  IFRS
                </div>
                <div className="text-xs text-stone-300 mt-0.5">{h.stat3Label}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-burgundy-dark/85 backdrop-blur-md border border-gold/35 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    {h.cardLabel}
                  </span>
                  <h2 className="brand-serif text-2xl font-bold text-white mt-0.5">
                    {h.cardTitle}
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded bg-gold/15 text-gold text-xs font-semibold">
                  2026
                </span>
              </div>

              <ul className="space-y-4 text-sm text-stone-200">
                {h.cardPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-gold font-bold mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>
                      <strong className="text-white">{pt.lead}</strong> {pt.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-gold/25 transition-colors text-xs text-gold-light"
                >
                  <span>
                    Instagram: <strong>{INSTAGRAM_HANDLE}</strong>
                  </span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DUAL PORTAL SPLIT: CLIENTS VS ACADEMY */}
      <section className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-burgundy">
            {h.splitTag}
          </span>
          <h2 className="brand-serif text-3xl sm:text-4xl font-bold text-charcoal mt-2">
            {h.splitTitle}
          </h2>
          <p className="text-stone-600 mt-2.5 text-sm sm:text-base">{h.splitDesc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {/* Client Portal Card */}
          <Link
            href="/xizmatlar"
            className="rounded-2xl burgundy-gradient text-ivory p-7 sm:p-9 border border-gold/40 card-hover flex flex-col justify-between shadow-xl group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold/20 text-gold flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                {h.clientPortalTag}
              </span>
              <h3 className="brand-serif text-3xl font-bold text-white mt-2">
                {h.clientPortalTitle}
              </h3>
              <p className="text-stone-200/90 text-sm mt-3 leading-relaxed">
                {h.clientPortalDesc}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-stone-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>1C 8.3 & BHMS (QQS, Foyda, Didox)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>QuickBooks Online (US Trucking, Factoring, IFTA)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>IFRS Transformatsiya & Cash Flow Nazorati</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-gold/20 text-sm font-bold text-gold group-hover:translate-x-1 transition-transform">
              {h.clientPortalBtn}
            </div>
          </Link>

          {/* Academy / Lessons Card */}
          <Link
            href="/darslar"
            className="rounded-2xl bg-white p-7 sm:p-9 border border-stone-200 card-hover flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-burgundy">
                {h.academyPortalTag}
              </span>
              <h3 className="brand-serif text-3xl font-bold text-charcoal mt-2 group-hover:text-burgundy transition-colors">
                {h.academyPortalTitle}
              </h3>
              <p className="text-stone-600 text-sm mt-3 leading-relaxed">
                {h.academyPortalDesc}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-stone-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-burgundy shrink-0" />
                  <span>Financial Accounting (Debitorlik, Cash Flow, COGS)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-burgundy shrink-0" />
                  <span>1C 8.3 va O‘zbekiston Soliq provodkalari</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-burgundy shrink-0" />
                  <span>QuickBooks Online amaliy keyslari</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-stone-100 text-sm font-bold text-burgundy group-hover:translate-x-1 transition-transform">
              {h.academyPortalBtn}
            </div>
          </Link>
        </div>
      </section>

      {/* FEATURED LESSONS */}
      <section className="py-16 bg-stone-100/80 border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-burgundy">
                {h.featuredLessonsTag}
              </span>
              <h2 className="brand-serif text-3xl sm:text-4xl font-bold text-charcoal mt-2">
                {h.featuredLessonsTitle}
              </h2>
            </div>
            <Link
              href="/darslar"
              className="text-sm font-bold text-burgundy hover:text-gold-dark transition-colors"
            >
              {h.featuredLessonsLink}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredLessons.map((lesson) => (
              <Link
                key={lesson.slug}
                href={`/darslar/${lesson.slug}`}
                className="rounded-2xl bg-white p-6 sm:p-7 border border-stone-200 card-hover group block"
              >
                <div className="flex items-center justify-between text-xs text-stone-500 mb-3">
                  <span className="px-2.5 py-1 rounded bg-burgundy/10 text-burgundy font-semibold">
                    {lesson.badge}
                  </span>
                  <span>{lesson.duration[lang]}</span>
                </div>
                <h3 className="brand-serif text-2xl font-bold text-charcoal group-hover:text-burgundy transition-colors">
                  {lesson.title[lang]}
                </h3>
                <p className="text-stone-600 text-sm mt-2.5 line-clamp-2">
                  {lesson.summary[lang]}
                </p>
                <div className="mt-4 text-xs font-bold text-burgundy flex items-center gap-1">
                  <span>{lang === "uz" ? "Darsni ochish" : "Read lesson"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Q&A BANNER */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-white border border-gold/40 p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-burgundy">
              <MessageSquareText className="w-4 h-4" />
              <span>{h.qaPreviewTag}</span>
            </div>
            <h2 className="brand-serif text-3xl font-bold text-charcoal">
              {h.qaPreviewTitle}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">{h.qaPreviewDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/savol-javob"
              className="px-6 py-3.5 rounded-full burgundy-gradient text-gold-light font-bold text-sm hover:opacity-95 transition-opacity shadow-md"
            >
              {h.qaPreviewBtn}
            </Link>
            <Link
              href="/kirish"
              className="px-6 py-3.5 rounded-full border border-burgundy/30 text-burgundy font-semibold text-sm hover:bg-burgundy/5 transition-colors"
            >
              {t.nav.login}
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT / LEAD CAPTURE */}
      <section className="py-16 sm:py-20 burgundy-gradient text-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {lang === "uz" ? "Hamkorlik" : "Partnership"}
            </span>
            <h2 className="brand-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              {lang === "uz"
                ? "Moliyaviy hisobingizni tartibga keltiramiz"
                : "Let’s Bring Structure to Your Financials"}
            </h2>
            <p className="text-stone-200/90 text-sm sm:text-base leading-relaxed">
              {lang === "uz"
                ? "Kompaniyangiz holatini bepul ko‘rib chiqamiz (1C yoki QuickBooks Online) va sizga optimal yechim taklif qilamiz."
                : "We offer a complimentary initial review of your 1C or QuickBooks Online setup and propose a tailored roadmap."}
            </p>
          </div>
          <div className="lg:col-span-6">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </>
  );
}
