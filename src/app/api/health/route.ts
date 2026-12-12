import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET() {
  const configured = isSupabaseConfigured();
  let dbStatus = "not_configured";

  if (configured) {
    try {
      const supabase = await createClient();
      if (supabase) {
        const { error } = await supabase
          .from("questions")
          .select("id", { count: "exact", head: true });
        dbStatus = error ? "error" : "ok";
      }
    } catch {
      dbStatus = "error";
    }
  }

  return NextResponse.json({
    ok: true,
    service: "nachtigal-fg",
    supabase: dbStatus,
    timestamp: new Date().toISOString(),
  });
}
