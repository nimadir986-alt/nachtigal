"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Search, ArrowRight, MessageSquareText } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { LESSONS, MODULE_LABELS, type LessonModule } from "@/data/lessons";

const MODULES: (LessonModule | "all")[] = [
  "all",
  "fa",
  "bhms_1c",
  "us_trucking",
  "ifrs",
];

export function LessonsView() {
  const { lang } = useLanguage();
  const [activeModule, setActiveModule] = useState<LessonModule | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = LESSONS.filter((lesson) => {
    const matchesModule =
      activeModule === "all" || lesson.module === activeModule;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lesson.title[lang].toLowerCase().includes(q) ||
      lesson.summary[lang].toLowerCase().includes(q) ||
      lesson.badge.toLowerCase().includes(q);
    return matchesModule && matchesQuery;
  });

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="burgundy-gradient text-ivory py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Nachtigal Academy
          </span>
          <h1 className="brand-serif text-4xl sm:text-5xl font-bold text-white max-w-3xl">
            {lang === "uz"
              ? "Buxgalteriya, 1C va QuickBooks Online bo‘yicha amaliy darslar"
              : "Practical Accounting, 1C & QuickBooks Online Lessons"}
          </h1>
          <p className="text-stone-200/90 max-w-2xl text-sm sm:text-base">
            {lang === "uz"
              ? "Modullarga bo‘lingan bepul qo‘llanmalar, provodkalar tahlili va real biznes keyslar. Dars bo‘yicha savolingiz bo‘lsa, Savol-Javob bo‘limida so‘rashingiz mumkin."
              : "Modular guides, journal entry breakdowns, and real accounting cases. Have a question about a lesson? Ask directly in our Q&A forum."}
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-stone-200">
          <div className="flex flex-wrap gap-2">
            {MODULES.map((mod) => {
              const active = activeModule === mod;
              return (
                <button
                  key={mod}
                  type="button"
                  onClick={() => setActiveModule(mod)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "burgundy-gradient text-gold-light shadow-sm"
                      : "bg-white border border-stone-200 text-stone-700 hover:border-burgundy"
                  }`}
                >
                  {MODULE_LABELS[mod][lang]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "uz" ? "Dars qidirish..." : "Search lessons..."
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-stone-200 text-sm focus:outline-none focus:border-burgundy"
            />
          </div>
        </div>

        <p className="text-sm text-stone-600 mt-4">
          {lang === "uz"
            ? MODULE_LABELS[activeModule].descUz
            : MODULE_LABELS[activeModule].descEn}
        </p>

        {/* Lessons Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white border border-stone-200 p-10 text-center text-stone-500 text-sm">
            {lang === "uz"
              ? "So‘rovingiz bo‘yicha dars topilmadi."
              : "No lessons matched your search."}
          </div>
        ) : (
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {filtered.map((lesson) => (
              <Link
                key={lesson.slug}
                href={`/darslar/${lesson.slug}`}
                className="rounded-2xl bg-white p-6 sm:p-7 border border-stone-200 card-hover group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded bg-burgundy/10 text-burgundy font-semibold">
                        {lesson.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-stone-100 text-stone-600 font-medium">
                        {lesson.level[lang]}
                      </span>
                    </div>
                    <span>{lesson.duration[lang]}</span>
                  </div>

                  <h2 className="brand-serif text-2xl font-bold text-charcoal group-hover:text-burgundy transition-colors">
                    {lesson.order < 10 ? `0${lesson.order}. ` : `${lesson.order}. `}
                    {lesson.title[lang]}
                  </h2>
                  <p className="text-stone-600 text-sm mt-2.5 leading-relaxed">
                    {lesson.summary[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-burgundy">
                  <span>
                    {lang === "uz" ? "Darsni to‘liq o‘qish" : "Open full lesson"}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Ask about lessons */}
        <div className="mt-12 rounded-2xl bg-burgundy/5 border border-burgundy/20 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-burgundy">
              <MessageSquareText className="w-4 h-4" />
              <span>
                {lang === "uz" ? "Tushunarsiz joyi bormi?" : "Have a question?"}
              </span>
            </div>
            <p className="text-sm text-stone-700">
              {lang === "uz"
                ? "Darslardagi provodkalar yoki soliq holatlari bo‘yicha savolingizni Savol-Javob bo‘limida qoldiring."
                : "Ask about any journal entry or tax rule inside our Q&A forum."}
            </p>
          </div>
          <Link
            href="/savol-javob?category=lessons"
            className="px-5 py-3 rounded-full burgundy-gradient text-gold-light text-xs font-bold uppercase tracking-wider shrink-0"
          >
            {lang === "uz" ? "Savol berish →" : "Ask in Q&A →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
