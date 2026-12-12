import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  SAMPLE_QUESTIONS,
  type QuestionCategory,
  type QuestionItem,
} from "@/data/qa";
import { QaListView } from "@/components/QaListView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Buxgalteriya Savol-Javob (1C, BHMS, QuickBooks, Soliq)",
  description:
    "O‘zbekiston buxgalteriyasi (1C 8.3, QQS, BHMS) va AQSH logistika (QuickBooks Online) bo‘yicha mijozlar va o‘quvchilarning savol-javob platformasi.",
  alternates: {
    canonical: "/savol-javob",
  },
};

export default async function QaPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const validCategories: QuestionCategory[] = [
    "bhms_1c",
    "us_gaap",
    "ifrs",
    "lessons",
  ];
  const initialCategory = validCategories.includes(category as QuestionCategory)
    ? (category as QuestionCategory)
    : "all";

  const configured = isSupabaseConfigured();
  let currentUser: { id: string; fullName: string; role: string } | null = null;
  let questions: QuestionItem[] = SAMPLE_QUESTIONS;

  if (configured) {
    const supabase = await createClient();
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

      const { data: rows } = await supabase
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

  return (
    <QaListView
      initialQuestions={questions}
      currentUser={currentUser}
      isConfigured={configured}
      initialCategory={initialCategory}
    />
  );
}
