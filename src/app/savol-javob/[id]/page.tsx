import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  SAMPLE_QUESTIONS,
  type AnswerItem,
  type QuestionCategory,
  type QuestionItem,
} from "@/data/qa";
import { QaDetailView } from "@/components/QaDetailView";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

async function fetchQuestionData(id: string) {
  if (id.startsWith("sample-")) {
    const sample = SAMPLE_QUESTIONS.find((q) => q.id === id) || null;
    return { question: sample, answers: sample?.answers ?? [], isSample: true };
  }

  if (!isSupabaseConfigured()) {
    return { question: null, answers: [], isSample: false };
  }

  const supabase = await createClient();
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { question } = await fetchQuestionData(id);

  if (!question || question.is_private) {
    return {
      title: "Savol-Javob",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: question.title,
    description: question.body.slice(0, 155),
    alternates: {
      canonical: `/savol-javob/${question.id}`,
    },
  };
}

export default async function QaDetailPage({ params }: Props) {
  const { id } = await params;
  const { question, answers, isSample } = await fetchQuestionData(id);

  if (!question) {
    notFound();
  }

  let currentUser: { id: string; fullName: string; role: string } | null = null;
  if (isSupabaseConfigured()) {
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
    }
  }

  const acceptedAnswer = answers.find((a) => a.is_accepted) ?? answers[0];
  const qaJsonLd = !question.is_private
    ? {
        "@context": "https://schema.org",
        "@type": "QAPage",
        mainEntity: {
          "@type": "Question",
          name: question.title,
          text: question.body,
          answerCount: answers.length,
          dateCreated: question.created_at,
          url: `${SITE_URL}/savol-javob/${question.id}`,
          ...(acceptedAnswer
            ? {
                acceptedAnswer: {
                  "@type": "Answer",
                  text: acceptedAnswer.body,
                  dateCreated: acceptedAnswer.created_at,
                  author: {
                    "@type": "Person",
                    name: acceptedAnswer.author?.full_name || "Nachtigal Ekspert",
                  },
                },
              }
            : {}),
        },
      }
    : null;

  return (
    <>
      {qaJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(qaJsonLd) }}
        />
      )}
      <QaDetailView
        question={question}
        initialAnswers={answers}
        currentUser={currentUser}
        isSample={isSample}
      />
    </>
  );
}
