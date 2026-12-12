"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MessageSquareText,
  Plus,
  Search,
  CheckCircle2,
  Lock,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import {
  QA_CATEGORIES,
  type QuestionCategory,
  type QuestionItem,
} from "@/data/qa";
import { createClient } from "@/lib/supabase/client";

const CATEGORY_LIST: (QuestionCategory | "all")[] = [
  "all",
  "bhms_1c",
  "us_gaap",
  "ifrs",
  "lessons",
];

export function QaListView({
  initialQuestions,
  currentUser,
  isConfigured,
  initialCategory = "all",
}: {
  initialQuestions: QuestionItem[];
  currentUser: { id: string; fullName: string; role: string } | null;
  isConfigured: boolean;
  initialCategory?: QuestionCategory | "all";
}) {
  const { lang } = useLanguage();
  const router = useRouter();

  const [questions, setQuestions] = useState<QuestionItem[]>(initialQuestions);
  const [category, setCategory] = useState<QuestionCategory | "all">(
    initialCategory
  );
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [qCategory, setQCategory] = useState<QuestionCategory>("bhms_1c");
  const [body, setBody] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = questions.filter((q) => {
    const matchesCat = category === "all" || q.category === category;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      q.title.toLowerCase().includes(term) ||
      q.body.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  });

  const handleAskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const supabase = createClient();
    if (!supabase || !currentUser) {
      setFormError(
        lang === "uz"
          ? "Savol yuborish uchun tizimga kiring."
          : "Please sign in to post a question."
      );
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("questions")
        .insert({
          author_id: currentUser.id,
          title: title.trim(),
          body: body.trim(),
          category: qCategory,
          is_private: isPrivate,
        })
        .select("*")
        .single();

      if (error) throw error;

      const created: QuestionItem = {
        ...data,
        author: {
          full_name: currentUser.fullName,
          role: (currentUser.role as "user" | "client" | "expert") || "user",
        },
        answers_count: 0,
      };

      setQuestions((prev) => [created, ...prev]);
      setTitle("");
      setBody("");
      setIsPrivate(false);
      setShowForm(false);
      router.push(`/savol-javob/savol/?id=${encodeURIComponent(created.id)}`);
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : lang === "uz"
            ? "Savolni saqlashda xatolik."
            : "Could not save question."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="burgundy-gradient text-ivory py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider">
              <MessageSquareText className="w-3.5 h-3.5" />
              {lang === "uz" ? "Buxgalteriya Savol-Javob" : "Accounting Q&A"}
            </span>
            <h1 className="brand-serif text-4xl sm:text-5xl font-bold text-white">
              {lang === "uz"
                ? "Mijozlar va O‘quvchilar Savol-Javob Markazi"
                : "Client & Learner Q&A Community"}
            </h1>
            <p className="text-stone-200/90 text-sm sm:text-base">
              {lang === "uz"
                ? "1C 8.3, soliq hisobotlari, QuickBooks Online va darslar bo‘yicha savolingizni qoldiring — Nachtigal ekspertlari va hamjamiyat javob beradi."
                : "Ask about 1C 8.3, local taxes, QuickBooks Online, or lessons and get verified answers from Nachtigal experts."}
            </p>
          </div>

          <div>
            {currentUser ? (
              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-burgundy-dark font-bold text-sm hover:bg-gold-light transition-colors shadow-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {lang === "uz" ? "Yangi savol berish" : "Ask a Question"}
                </span>
              </button>
            ) : (
              <Link
                href="/kirish"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-burgundy-dark font-bold text-sm hover:bg-gold-light transition-colors shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {lang === "uz"
                    ? "Savol berish uchun kiring"
                    : "Sign In to Ask"}
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {!isConfigured && (
          <div className="mb-6 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong>Namuna rejimi:</strong> Hozircha namuna savol-javoblar
              ko‘rsatilmoqda. Jonli ro‘yxatdan o‘tish va savol qabul qilish uchun
              Supabase kalitlarini ulab,{" "}
              <code className="bg-amber-100 px-1 rounded">supabase/schema.sql</code>{" "}
              ni ishga tushiring.
            </div>
          </div>
        )}

        {/* New Question Form */}
        {showForm && currentUser && (
          <form
            onSubmit={handleAskSubmit}
            className="mb-8 rounded-2xl bg-white border border-gold/50 p-6 sm:p-7 shadow-md space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="brand-serif text-2xl font-bold text-burgundy">
                {lang === "uz" ? "Yangi savol yozish" : "Post a New Question"}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-xs text-stone-500 hover:text-burgundy cursor-pointer"
              >
                {lang === "uz" ? "Yopish ✕" : "Close ✕"}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  {lang === "uz" ? "Savol sarlavhasi" : "Question Title"}
                </label>
                <input
                  type="text"
                  required
                  minLength={8}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    lang === "uz"
                      ? "Masalan: 1C 8.3 da QQS hisobga olish tartibi"
                      : "e.g. How to record factoring fees in QuickBooks?"
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-burgundy"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  {lang === "uz" ? "Bo‘lim" : "Category"}
                </label>
                <select
                  value={qCategory}
                  onChange={(e) =>
                    setQCategory(e.target.value as QuestionCategory)
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-burgundy"
                >
                  <option value="bhms_1c">{QA_CATEGORIES.bhms_1c[lang]}</option>
                  <option value="us_gaap">{QA_CATEGORIES.us_gaap[lang]}</option>
                  <option value="ifrs">{QA_CATEGORIES.ifrs[lang]}</option>
                  <option value="lessons">{QA_CATEGORIES.lessons[lang]}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                {lang === "uz" ? "Batafsil tavsif" : "Details"}
              </label>
              <textarea
                required
                minLength={15}
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={
                  lang === "uz"
                    ? "Vaziyatni, raqamlar yoki dasturdagi holatni batafsil yozing..."
                    : "Describe the accounting scenario or software issue..."
                }
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-burgundy"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-stone-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="rounded border-stone-300 accent-burgundy"
                />
                <Lock className="w-3.5 h-3.5 text-burgundy" />
                <span>
                  {lang === "uz"
                    ? "Shaxsiy savol (faqat men va Nachtigal eksperti ko‘rsin)"
                    : "Private question (visible only to me and Nachtigal experts)"}
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-xl burgundy-gradient text-gold-light text-xs font-bold uppercase tracking-wider hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                {submitting
                  ? lang === "uz"
                    ? "Yuborilmoqda..."
                    : "Posting..."
                  : lang === "uz"
                    ? "Savolni joylash"
                    : "Post Question"}
              </button>
            </div>

            {formError && (
              <p className="text-xs font-semibold text-red-700 bg-red-50 p-3 rounded-xl">
                {formError}
              </p>
            )}
          </form>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-stone-200">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_LIST.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? "burgundy-gradient text-gold-light shadow-sm"
                    : "bg-white border border-stone-200 text-stone-700 hover:border-burgundy"
                }`}
              >
                {QA_CATEGORIES[cat][lang]}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === "uz" ? "Savol qidirish..." : "Search questions..."
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-stone-200 text-sm focus:outline-none focus:border-burgundy"
            />
          </div>
        </div>

        {/* Questions List */}
        <div className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white border border-stone-200 p-10 text-center text-sm text-stone-500">
              {lang === "uz"
                ? "Hozircha bu bo‘limda savollar yo‘q."
                : "No questions in this category yet."}
            </div>
          ) : (
            filtered.map((q) => (
              <Link
                key={q.id}
                href={`/savol-javob/savol/?id=${encodeURIComponent(q.id)}`}
                className="block rounded-2xl bg-white border border-stone-200 p-6 card-hover group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-burgundy/10 text-burgundy font-semibold">
                      {QA_CATEGORIES[q.category]?.[lang] ?? q.category}
                    </span>
                    {q.is_private && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-stone-100 text-stone-700 font-semibold">
                        <Lock className="w-3 h-3" />
                        {lang === "uz" ? "Shaxsiy" : "Private"}
                      </span>
                    )}
                    {q.is_resolved && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {lang === "uz" ? "Javob berilgan" : "Resolved"}
                      </span>
                    )}
                  </div>
                  <span className="text-stone-400">
                    {new Date(q.created_at).toLocaleDateString("uz-UZ")}
                  </span>
                </div>

                <h2 className="brand-serif text-2xl font-bold text-charcoal group-hover:text-burgundy transition-colors">
                  {q.title}
                </h2>
                <p className="text-sm text-stone-600 mt-2 line-clamp-2">
                  {q.body}
                </p>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-charcoal">
                      {q.author?.full_name || "Foydalanuvchi"}
                    </span>
                    {q.author?.role === "client" && (
                      <span className="px-2 py-0.5 rounded bg-gold/20 text-burgundy-dark font-semibold">
                        {lang === "uz" ? "Mijoz" : "Client"}
                      </span>
                    )}
                    {q.author?.role === "expert" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded burgundy-gradient text-gold-light font-semibold">
                        <Sparkles className="w-3 h-3" />
                        Ekspert
                      </span>
                    )}
                  </div>
                  <span className="font-semibold text-burgundy">
                    {q.answers_count ?? q.answers?.length ?? 0}{" "}
                    {lang === "uz" ? "ta javob →" : "answers →"}
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
