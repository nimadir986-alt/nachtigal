import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const contact = String(body?.contact ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const notes = String(body?.notes ?? "").trim();

    if (name.length < 2 || contact.length < 4 || !service) {
      return NextResponse.json(
        { error: "Iltimos, ism, aloqa ma'lumoti va yo‘nalishni to‘liq kiriting." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error } = await supabase.from("consultations").insert({
        name,
        contact,
        service,
        notes: notes || null,
        user_id: user?.id ?? null,
      });

      if (error) {
        return NextResponse.json(
          { error: "Ma'lumotni saqlashda xatolik yuz berdi." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      savedToDatabase: Boolean(supabase),
    });
  } catch {
    return NextResponse.json(
      { error: "Noto‘g‘ri so‘rov formati." },
      { status: 400 }
    );
  }
}
