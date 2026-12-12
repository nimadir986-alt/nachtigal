"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SAMPLE_QUESTIONS, type QuestionCategory, type QuestionItem } from "@/data/qa";
import { QaListView } from "./QaListView";
async function loadList() {
  const configured = isSupabaseConfigured();
  let currentUser: { id: string; fullName: string; role: string } | null = null;
  let questions: QuestionItem[] = SAMPLE_QUESTIONS;

  if (configured) {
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

      const { data: rows, error: queryError } = await supabase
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
          author:profiles!questions_author_id_fkey(full_name, role, company_name),
          answers(count)
        `
        )
        .order("created_at", { ascending: false })
        .limit(50);

      if (queryError) throw new Error(queryError.message);
      if (rows && rows.length > 0) {
        questions = rows.map((row) => {
          const authorObj = Array.isArray(row.author)
            ? row.author[0]
            : row.author;
          const countArr = Array.isArray(row.answers) ? row.answers : [];
          const countVal =
            typeof countArr[0]?.count === "number" ? countArr[0].count : 0;
          return {
            id: row.id,
            author_id: row.author_id,
            title: row.title,
            body: row.body,
            category: row.category as QuestionCategory,
            is_private: row.is_private,
            is_resolved: row.is_resolved,
            created_at: row.created_at,
            author: authorObj || { full_name: "Foydalanuvchi", role: "user" },
            answers_count: countVal,
          };
        });
      } else if (rows) {
        questions = [];
      }
    }
  }

  return { currentUser, questions, configured };
}
export function QaBrowserList() {
  const [state, setState] = useState<Awaited<ReturnType<typeof loadList>> | null>(null);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState<QuestionCategory | "all">("all");
  useEffect(() => {
    let active = true;
    const value = new URLSearchParams(window.location.search).get("category");
    loadList().then(data => {
      if (active) {
        if (["bhms_1c", "us_gaap", "ifrs", "lessons"].includes(value || "")) setCategory(value as QuestionCategory);
        setState(data);
      }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []);
  if (error) return <p className="p-8 text-center">Savollarni yuklab bo‘lmadi. / Unable to load questions. <button onClick={() => window.location.reload()}>Qayta urinish</button></p>;
  if (!state) return <p className="p-8 text-center">Yuklanmoqda / Loading…</p>;
  return <QaListView initialQuestions={state.questions} currentUser={state.currentUser} isConfigured={state.configured} initialCategory={category} />;
}
