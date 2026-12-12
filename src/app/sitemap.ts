import type { MetadataRoute } from "next";
import { LESSONS } from "@/data/lessons";
import { SITE_URL } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/xizmatlar`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/darslar`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/standartlar`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/savol-javob`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
  ];

  const lessonRoutes: MetadataRoute.Sitemap = LESSONS.map((lesson) => ({
    url: `${SITE_URL}/darslar/${lesson.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  let qaRoutes: MetadataRoute.Sitemap = [];
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      if (supabase) {
        const { data } = await supabase
          .from("questions")
          .select("id, created_at")
          .eq("is_private", false)
          .order("created_at", { ascending: false })
          .limit(500);

        if (data) {
          qaRoutes = data.map((row) => ({
            url: `${SITE_URL}/savol-javob/${row.id}`,
            lastModified: new Date(row.created_at),
            changeFrequency: "weekly",
            priority: 0.7,
          }));
        }
      }
    } catch {
      qaRoutes = [];
    }
  }

  return [...staticRoutes, ...lessonRoutes, ...qaRoutes];
}
