"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SAMPLE_QUESTIONS, type AnswerItem, type QuestionCategory, type QuestionItem } from "@/data/qa";
import { QaDetailView } from "./QaDetailView";
async function fetchQuestionData(id: string) {
  if (id.startsWith("sample-")) {
    const sample = SAMPLE_QUESTIONS.find((q) => q.id === id) || null;
    return { question: sample, answers: sample?.answers ?? [], isSample: true };
  }

  if (!isSupabaseConfigured()) {
    return { question: null, answers: [], isSample: false };
  }

  const supabase = createClient();
  if (!supabase) return { question: null, answers: [], isSample: false };

  const { data: qRow } = await supabase
    .from("questions")
    .select(
      `
      id,
      author_id,
      title,
      body,
      category,
      is_private,
      is_resolved,
      created_at,
      author:profiles!questions_author_id_fkey(full_name, role, company_name)
    `
    )
    .eq("id", id)
    .single();

  if (!qRow) return { question: null, answers: [], isSample: false };

  const authorObj = Array.isArray(qRow.author) ? qRow.author[0] : qRow.author;
  const question: QuestionItem = {
    id: qRow.id,
    author_id: qRow.author_id,
    title: qRow.title,
    body: qRow.body,
    category: qRow.category as QuestionCategory,
    is_private: qRow.is_private,
    is_resolved: qRow.is_resolved,
    created_at: qRow.created_at,
    author: authorObj || { full_name: "Foydalanuvchi", role: "user" },
  };

  const { data: aRows } = await supabase
    .from("answers")
    .select(
      `
      id,
      question_id,
      author_id,
      body,
      is_accepted,
      created_at,
      author:profiles!answers_author_id_fkey(full_name, role, company_name)
    `
    )
    .eq("question_id", id)
    .order("is_accepted", { ascending: false })
    .order("created_at", { ascending: true });

  const answers: AnswerItem[] = (aRows ?? []).map((row) => {
    const aAuthor = Array.isArray(row.author) ? row.author[0] : row.author;
    return {
      id: row.id,
      question_id: row.question_id,
      author_id: row.author_id,
      body: row.body,
      is_accepted: row.is_accepted,
      created_at: row.created_at,
      author: aAuthor || { full_name: "Foydalanuvchi", role: "user" },
    };
  });

  return { question, answers, isSample: false };
}

async function loadDetail(id: string) {
  const data = await fetchQuestionData(id);
  let currentUser: { id: string; fullName: string; role: string } | null = null;
  if (isSupabaseConfigured()) {
    const supabase = createClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, role")
          .eq("id", user.id)
          .single();
        currentUser = {
          id: user.id,
          fullName:
            profile?.full_name ||
            (user.user_metadata?.full_name as string) ||
            user.email?.split("@")[0] ||
            "Foydalanuvchi",
          role: profile?.role || "user",
        };
      }
    }
  }

  return { ...data, currentUser };
}
export function QaBrowserDetail() {
  const [state, setState] = useState<Awaited<ReturnType<typeof loadDetail>> | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    const id = new URLSearchParams(window.location.search).get("id") || "";
    loadDetail(id).then(data => { if (active) setState(data); }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []);
  if (error || (state && !state.question)) return <p className="p-8 text-center">Savol topilmadi yoki ruxsat yo‘q. / Question unavailable. <Link href="/savol-javob/">Savol-javob</Link></p>;
  if (!state || !state.question) return <p className="p-8 text-center">Yuklanmoqda / Loading…</p>;
  return <QaDetailView question={state.question} initialAnswers={state.answers} currentUser={state.currentUser} isSample={state.isSample} />;
}
