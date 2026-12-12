"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageSquareText } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { MODULE_LABELS, type Lesson } from "@/data/lessons";

export function LessonDetailView({
  lesson,
  nextLesson,
}: {
  lesson: Lesson;
  nextLesson: Lesson | null;
}) {
  const { lang } = useLanguage();

  return (
    <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6">
      <Link
        href="/darslar"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{lang === "uz" ? "Barcha darslarga qaytish" : "Back to all lessons"}</span>
      </Link>

      <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-10 shadow-sm">
        <div className="flex flex-wrap items-center gap-2.5 text-xs mb-4">
          <span className="px-3 py-1 rounded-full bg-burgundy/10 text-burgundy font-semibold">
            {MODULE_LABELS[lesson.module][lang]}
          </span>
          <span className="px-3 py-1 rounded-full bg-gold/15 text-burgundy-dark font-semibold">
            {lesson.badge}
          </span>
          <span className="text-stone-500">{lesson.duration[lang]}</span>
        </div>

        <h1 className="brand-serif text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
          {lesson.title[lang]}
        </h1>

        <p className="mt-4 text-stone-600 text-base leading-relaxed border-b border-stone-100 pb-6">
          {lesson.summary[lang]}
        </p>

        <div className="mt-8 space-y-8">
          {lesson.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="brand-serif text-2xl font-bold text-burgundy">
                {section.heading[lang]}
              </h2>
              {section.paragraphs[lang].map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-stone-700 text-sm sm:text-base leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}

          {lesson.journalEntries && lesson.journalEntries.length > 0 && (
            <section className="space-y-4">
              <h2 className="brand-serif text-2xl font-bold text-burgundy">
                {lang === "uz"
                  ? "Amaliy Provodkalar (Debit / Credit)"
                  : "Practical Journal Entries (Debit / Credit)"}
              </h2>
              <div className="space-y-3">
                {lesson.journalEntries.map((entry, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-stone-200 bg-ivory p-4 sm:p-5 space-y-2"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-burgundy">
                      {entry.label[lang]}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      <div className="p-3 rounded-xl bg-white border border-stone-200">
                        <span className="text-[11px] font-bold uppercase text-emerald-700 block">
                          Debit (Dt)
                        </span>
                        <span className="font-semibold text-charcoal">
                          {entry.debit}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-stone-200">
                        <span className="text-[11px] font-bold uppercase text-burgundy block">
                          Credit (Kt)
                        </span>
                        <span className="font-semibold text-charcoal">
                          {entry.credit}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-stone-600">{entry.note[lang]}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="p-5 rounded-2xl bg-burgundy/5 border-l-4 border-burgundy">
            <div className="text-xs font-bold uppercase tracking-wider text-burgundy mb-1">
              {lang === "uz" ? "Asosiy Xulosa" : "Key Takeaway"}
            </div>
            <p className="text-sm sm:text-base text-charcoal font-medium leading-relaxed">
              {lesson.keyTakeaway[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <Link
          href="/savol-javob?category=lessons"
          className="rounded-2xl bg-white border border-stone-200 p-5 hover:border-burgundy transition-colors flex items-center justify-between"
        >
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-burgundy">
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>{lang === "uz" ? "Savolingiz bormi?" : "Have a question?"}</span>
            </div>
            <div className="text-sm font-semibold text-charcoal mt-1">
              {lang === "uz"
                ? "Ushbu dars bo‘yicha savol berish"
                : "Ask about this lesson in Q&A"}
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-burgundy" />
        </Link>

        {nextLesson && (
          <Link
            href={`/darslar/${nextLesson.slug}`}
            className="rounded-2xl burgundy-gradient text-ivory p-5 hover:opacity-95 transition-opacity flex items-center justify-between"
          >
            <div className="min-w-0 pr-3">
              <div className="text-xs font-bold uppercase text-gold">
                {lang === "uz" ? "Keyingi dars" : "Next Lesson"}
              </div>
              <div className="text-sm font-semibold text-white mt-1 truncate">
                {nextLesson.title[lang]}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gold shrink-0" />
          </Link>
        )}
      </div>
    </article>
  );
}
