import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LESSONS } from "@/data/lessons";
import { LessonDetailView } from "@/components/LessonDetailView";
import { SITE_URL } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lesson = LESSONS.find((l) => l.slug === slug);
  if (!lesson) {
    return { title: "Dars topilmadi" };
  }

  return {
    title: lesson.title.uz,
    description: lesson.summary.uz,
    keywords: lesson.seoKeywords,
    alternates: {
      canonical: `/darslar/${lesson.slug}/`,
    },
    openGraph: {
      type: "article",
      title: lesson.title.uz,
      description: lesson.summary.uz,
      url: `${SITE_URL}/darslar/${lesson.slug}`,
    },
  };
}

export default async function LessonDetailPage({ params }: Props) {
  const { slug } = await params;
  const idx = LESSONS.findIndex((l) => l.slug === slug);
  if (idx === -1) {
    notFound();
  }

  const lesson = LESSONS[idx];
  const nextLesson = LESSONS[(idx + 1) % LESSONS.length] ?? null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: lesson.title.uz,
    description: lesson.summary.uz,
    author: {
      "@type": "Organization",
      name: "NACHTIGAL X.T Financial Group",
    },
    publisher: {
      "@type": "Organization",
      name: "NACHTIGAL X.T Financial Group",
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/darslar/${lesson.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LessonDetailView lesson={lesson} nextLesson={nextLesson} />
    </>
  );
}
