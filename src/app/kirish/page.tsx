"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, UserPlus, LogIn, AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { useLanguage } from "@/components/LanguageProvider";

export default function AuthPage() {
  const { lang } = useLanguage();
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"user" | "client">("user");
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    const supabase = createClient();
    if (!supabase) {
      setError(
        lang === "uz"
          ? "Supabase ulanishi hali sozlanmagan (.env.local)."
          : "Supabase connection is not configured yet."
      );
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        router.push("/savol-javob");
        router.refresh();
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
            data: {
              full_name: fullName.trim(),
              role,
              company_name: role === "client" ? companyName.trim() : "",
            },
          },
        });
        if (signUpError) throw signUpError;

        if (data.session) {
          router.push("/savol-javob");
          router.refresh();
        } else {
          setMessage(
            lang === "uz"
              ? "Ro‘yxatdan o‘tish muvaffaqiyatli! Emailingizga yuborilgan tasdiqlash havolasini bosing."
              : "Registration successful! Please check your email to confirm your account."
          );
        }
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : lang === "uz"
            ? "Xatolik yuz berdi."
            : "Authentication error."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 max-w-lg mx-auto">
      <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-9 shadow-sm">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl burgundy-gradient text-gold flex items-center justify-center mx-auto mb-3">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="brand-serif text-3xl font-bold text-charcoal">
            {mode === "login"
              ? lang === "uz"
                ? "Hisobga kirish"
                : "Sign In"
              : lang === "uz"
                ? "Ro‘yxatdan o‘tish"
                : "Create Account"}
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1.5">
            {lang === "uz"
              ? "Savol-Javob bo‘limida savol berish va javob yozish uchun kiring."
              : "Sign in to ask questions and participate in the Q&A forum."}
          </p>
        </div>

        {!configured && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              <span>Supabase hali ulanmagan</span>
            </div>
            <p>
              Ro‘yxatdan o‘tish ishlashi uchun{" "}
              <code className="font-mono bg-amber-100 px-1 rounded">.env.local</code>{" "}
              (yoki Vercel Environment Variables) ga Supabase URL va Anon Key
              kiriting.
            </p>
          </div>
        )}

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-stone-100 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
              setMessage(null);
            }}
            className={`py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              mode === "login"
                ? "bg-white text-burgundy shadow-sm"
                : "text-stone-600"
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{lang === "uz" ? "Kirish" : "Sign In"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
              setMessage(null);
            }}
            className={`py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              mode === "register"
                ? "bg-white text-burgundy shadow-sm"
                : "text-stone-600"
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{lang === "uz" ? "Ro‘yxatdan o‘tish" : "Register"}</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  {lang === "uz" ? "Ismingiz" : "Full Name"}
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === "uz" ? "Masalan: Jasur Alimov" : "John Doe"}
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  {lang === "uz" ? "Maqomingiz" : "Account Type"}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole("user")}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                      role === "user"
                        ? "border-burgundy bg-burgundy/5 text-burgundy"
                        : "border-stone-200 text-stone-600"
                    }`}
                  >
                    {lang === "uz" ? "O‘quvchi / Buxgalter" : "Learner / Accountant"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("client")}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                      role === "client"
                        ? "border-burgundy bg-burgundy/5 text-burgundy"
                        : "border-stone-200 text-stone-600"
                    }`}
                  >
                    {lang === "uz" ? "Mijoz / Biznes egasi" : "Client / Business Owner"}
                  </button>
                </div>
              </div>

              {role === "client" && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                    {lang === "uz"
                      ? "Kompaniya nomi (ixtiyoriy)"
                      : "Company Name (optional)"}
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Masalan: Atlas Logistics LLC"
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm"
                  />
                </div>
              )}
            </>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              {lang === "uz" ? "Parol" : "Password"}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !configured}
            className="w-full py-3.5 rounded-xl burgundy-gradient text-gold-light font-bold text-sm uppercase tracking-wide hover:opacity-95 transition-opacity disabled:opacity-50 cursor-pointer"
          >
            {loading
              ? lang === "uz"
                ? "Kuting..."
                : "Please wait..."
              : mode === "login"
                ? lang === "uz"
                  ? "Kirish"
                  : "Sign In"
                : lang === "uz"
                  ? "Ro‘yxatdan o‘tish"
                  : "Create Account"}
          </button>

          {error && (
            <p className="text-xs font-semibold text-red-700 bg-red-50 p-3 rounded-xl">
              {error}
            </p>
          )}
          {message && (
            <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 p-3 rounded-xl">
              {message}
            </p>
          )}
        </form>

        <div className="mt-6 pt-5 border-t border-stone-100 text-center text-xs text-stone-500">
          <Link href="/savol-javob" className="text-burgundy font-semibold hover:underline">
            {lang === "uz"
              ? "← Savol-Javob bo‘limiga qaytish"
              : "← Back to Q&A Forum"}
          </Link>
        </div>
      </div>
    </div>
  );
}
