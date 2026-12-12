"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Sparkles,
  Send,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import {
  QA_CATEGORIES,
  type AnswerItem,
  type QuestionItem,
} from "@/data/qa";
import { createClient } from "@/lib/supabase/client";

export function QaDetailView({
  question,
  initialAnswers,
  currentUser,
  isSample,
}: {
  question: QuestionItem;
  initialAnswers: AnswerItem[];
  currentUser: { id: string; fullName: string; role: string } | null;
  isSample: boolean;
}) {
  const { lang } = useLanguage();

  const [answers, setAnswers] = useState<AnswerItem[]>(initialAnswers);
  const [resolved, setResolved] = useState(question.is_resolved);
  const [answerBody, setAnswerBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canModerate =
    currentUser &&
    (currentUser.id === question.author_id || currentUser.role === "expert");

  const handleAnswerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isSample) {
      setError(
        lang === "uz"
          ? "Bu namuna savol. Haqiqiy javob yozish uchun Supabase ulangan bo‘lishi kerak."
          : "This is a sample thread. Connect Supabase to post live answers."
      );
      return;
    }

    const supabase = createClient();
    if (!supabase || !currentUser) return;

    setSubmitting(true);
    try {
      const { data, error: insertError } = await supabase
        .from("answers")
        .insert({
          question_id: question.id,
          author_id: currentUser.id,
          body: answerBody.trim(),
        })
        .select("*")
        .single();

      if (insertError) throw insertError;

      const created: AnswerItem = {
        ...data,
        author: {
          full_name: currentUser.fullName,
          role: (currentUser.role as "user" | "client" | "expert") || "user",
        },
      };

      setAnswers((prev) => [...prev, created]);
      setAnswerBody("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : lang === "uz"
            ? "Javobni saqlashda xatolik."
            : "Could not save answer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleAcceptAnswer = async (answerId: string) => {
    if (isSample || !canModerate) return;
    const supabase = createClient();
    if (!supabase) return;

    const { error: acceptError } = await supabase
      .from("answers")
      .update({ is_accepted: true })
      .eq("id", answerId);
    if (acceptError) { setError(acceptError.message); return; }
    const { error: resolveError } = await supabase
      .from("questions")
      .update({ is_resolved: true })
      .eq("id", question.id);

    if (resolveError) { setError(resolveError.message); return; }
    setAnswers((prev) =>
      prev.map((a) =>
        a.id === answerId ? { ...a, is_accepted: true } : a
      )
    );
    setResolved(true);
  };

  return (
    <div className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6">
      <Link
        href="/savol-javob"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>
          {lang === "uz" ? "Barcha savollarga qaytish" : "Back to all questions"}
        </span>
      </Link>

      {/* Question Card */}
      <article className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-9 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-burgundy/10 text-burgundy font-semibold">
              {QA_CATEGORIES[question.category]?.[lang] ?? question.category}
            </span>
            {question.is_private && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-stone-100 text-stone-700 font-semibold">
                <Lock className="w-3 h-3" />
                {lang === "uz" ? "Shaxsiy savol" : "Private Question"}
              </span>
            )}
            {resolved && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {lang === "uz" ? "Hal qilindi" : "Resolved"}
              </span>
            )}
          </div>
          <span className="text-stone-400">
            {new Date(question.created_at).toLocaleDateString("uz-UZ")}
          </span>
        </div>

        <h1 className="brand-serif text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
          {question.title}
        </h1>

        <p className="mt-4 text-stone-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
          {question.body}
        </p>

        <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-2.5 text-xs text-stone-500">
          <span className="font-semibold text-charcoal">
            {question.author?.full_name || "Foydalanuvchi"}
          </span>
          {question.author?.role === "client" && (
            <span className="px-2 py-0.5 rounded bg-gold/20 text-burgundy-dark font-semibold">
              {question.author.company_name
                ? `${lang === "uz" ? "Mijoz" : "Client"} • ${question.author.company_name}`
                : lang === "uz"
                  ? "Mijoz"
                  : "Client"}
            </span>
          )}
        </div>
      </article>

      {/* Answers */}
      <section className="mt-8 space-y-4">
        <h2 className="brand-serif text-2xl font-bold text-charcoal">
          {answers.length} {lang === "uz" ? "ta javob" : "Answers"}
        </h2>

        {answers.length === 0 ? (
          <div className="rounded-2xl bg-white border border-stone-200 p-6 text-sm text-stone-500">
            {lang === "uz"
              ? "Hozircha javob yozilmagan. Birinchi bo‘lib javob bering."
              : "No answers yet. Be the first to reply."}
          </div>
        ) : (
          answers.map((ans) => {
            const isExpert = ans.author?.role === "expert";
            return (
              <div
                key={ans.id}
                className={`rounded-2xl p-6 border ${
                  ans.is_accepted
                    ? "bg-emerald-50/40 border-emerald-300"
                    : isExpert
                      ? "bg-white border-gold/60 shadow-sm"
                      : "bg-white border-stone-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-charcoal">
                      {ans.author?.full_name || "Foydalanuvchi"}
                    </span>
                    {isExpert && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full burgundy-gradient text-gold-light font-semibold">
                        <Sparkles className="w-3 h-3" />
                        Nachtigal Ekspert
                      </span>
                    )}
                    {ans.is_accepted && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        {lang === "uz" ? "Tasdiqlangan javob" : "Accepted Answer"}
                      </span>
                    )}
                  </div>
                  <span className="text-stone-400">
                    {new Date(ans.created_at).toLocaleDateString("uz-UZ")}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-stone-700 leading-relaxed whitespace-pre-line">
                  {ans.body}
                </p>

                {canModerate && !ans.is_accepted && !isSample && (
                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => handleAcceptAnswer(ans.id)}
                      className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
                    >
                      ✓{" "}
                      {lang === "uz"
                        ? "To‘g‘ri javob sifatida tasdiqlash"
                        : "Mark as accepted answer"}
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

      {/* Answer Form */}
      <section className="mt-8">
        {currentUser ? (
          <form
            onSubmit={handleAnswerSubmit}
            className="rounded-2xl bg-white border border-stone-200 p-6 space-y-4"
          >
            <h3 className="brand-serif text-xl font-bold text-burgundy">
              {lang === "uz" ? "Javob yozish" : "Write an Answer"}
            </h3>
            <textarea
              required
              minLength={5}
              rows={4}
              value={answerBody}
              onChange={(e) => setAnswerBody(e.target.value)}
              placeholder={
                lang === "uz"
                  ? "Aniq va tushunarli javobingizni yozing..."
                  : "Share a clear and helpful answer..."
              }
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-burgundy"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-500">
                {lang === "uz" ? "Muallif:" : "Posting as:"}{" "}
                <strong>{currentUser.fullName}</strong>
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl burgundy-gradient text-gold-light text-xs font-bold uppercase tracking-wider hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {submitting
                    ? lang === "uz"
                      ? "Yuborilmoqda..."
                      : "Sending..."
                    : lang === "uz"
                      ? "Javob yuborish"
                      : "Post Answer"}
                </span>
              </button>
            </div>
            {error && (
              <p className="text-xs font-semibold text-red-700 bg-red-50 p-3 rounded-xl">
                {error}
              </p>
            )}
          </form>
        ) : (
          <div className="rounded-2xl bg-burgundy/5 border border-burgundy/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-stone-700">
              {lang === "uz"
                ? "Javob yozish yoki o‘z savolingizni berish uchun ro‘yxatdan o‘ting."
                : "Sign in or create an account to post an answer."}
            </div>
            <Link
              href="/kirish"
              className="px-5 py-2.5 rounded-full burgundy-gradient text-gold-light text-xs font-bold uppercase tracking-wider text-center shrink-0"
            >
              {lang === "uz" ? "Kirish / Ro‘yxatdan o‘tish" : "Sign In"}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
