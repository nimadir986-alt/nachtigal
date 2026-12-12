"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
export default function Callback() {
  const started = useRef(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    async function complete() {
      const code = new URLSearchParams(window.location.search).get("code");
      const client = createClient();
      if (!client || !code) throw new Error("Missing authentication code");
      const { error } = await client.auth.exchangeCodeForSession(code);
      if (error) throw error;
      window.location.replace("/savol-javob/");
    }
    complete().catch(() => setError(true));
  }, []);
  return <div className="p-8 text-center">{error ? <>Tasdiqlashda xatolik / Verification failed. <Link href="/kirish/">Kirish</Link></> : "Tasdiqlanmoqda / Verifying…"}</div>;
}
