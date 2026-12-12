"use client";

import React, { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "./LanguageProvider";

export function ConsultationForm({
  defaultService = "Mahalliy buxgalteriya (BHMS & 1C)",
}: {
  defaultService?: string;
}) {
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(defaultService);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const client = createClient();
      if (!client) throw new Error("Supabase sozlanmagan / not configured");
      if (name.trim().length < 2 || contact.trim().length < 4 || !service.trim()) throw new Error("Ma’lumotlarni to‘liq kiriting / Complete the form");
      const { data: { user } } = await client.auth.getUser();
      const { error } = await client.from("consultations").insert({ name: name.trim(), contact: contact.trim(), service: service.trim(), notes: notes.trim() || null, user_id: user?.id ?? null });
      if (error) throw new Error(error.message);

      setSuccessMsg(
        lang === "uz"
          ? "Rahmat! So‘rovingiz qabul qilindi. Tez orada mutaxassisimiz bog‘lanadi."
          : "Thank you! Your request has been received. Our team will contact you shortly."
      );
      setName("");
      setContact("");
      setNotes("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === "uz"
            ? "Yuborishda xatolik yuz berdi"
            : "Submission failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white text-charcoal p-6 sm:p-8 shadow-2xl space-y-4 border border-gold/30"
    >
      <h3 className="brand-serif text-2xl font-bold text-burgundy">
        {lang === "uz" ? "Konsultatsiyaga yozilish" : "Request a Consultation"}
      </h3>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
          {lang === "uz" ? "Ismingiz" : "Your Name"}
        </label>
        <input
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={lang === "uz" ? "Masalan: Jasur" : "e.g. Alex"}
          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
          {lang === "uz"
            ? "Telefon yoki Telegram (@username)"
            : "Phone or Telegram (@username)"}
        </label>
        <input
          type="text"
          required
          minLength={4}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="+998 90 123 45 67"
          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
          {lang === "uz" ? "Yo‘nalishni tanlang" : "Select Practice Area"}
        </label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm bg-white"
        >
          <option value="Mahalliy buxgalteriya (BHMS & 1C)">
            {lang === "uz"
              ? "Mahalliy buxgalteriya (BHMS & 1C 8.3)"
              : "National Accounting (NAS & 1C 8.3)"}
          </option>
          <option value="US Logistics / QuickBooks Online (US GAAP)">
            {lang === "uz"
              ? "US Logistics / QuickBooks Online (US GAAP)"
              : "US Trucking / QuickBooks Online (US GAAP)"}
          </option>
          <option value="IFRS Transformatsiya / Konsalting">
            {lang === "uz"
              ? "IFRS Transformatsiya / Moliyaviy tahlil"
              : "IFRS Transformation / Financial Advisory"}
          </option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
          {lang === "uz" ? "Qisqacha izoh (ixtiyoriy)" : "Brief Note (optional)"}
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            lang === "uz"
              ? "Masalan: 5 ta yuk mashinasi uchun QuickBooks yoki MChJ 1C tiklash"
              : "e.g. 5 trucks QuickBooks bookkeeping or 1C cleanup"
          }
          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-burgundy text-sm resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-xl burgundy-gradient text-gold-light font-bold text-sm tracking-wide uppercase hover:opacity-95 transition-opacity shadow-md disabled:opacity-60 cursor-pointer"
      >
        {loading
          ? lang === "uz"
            ? "Yuborilmoqda..."
            : "Submitting..."
          : lang === "uz"
            ? "So‘rov yuborish"
            : "Submit Request"}
      </button>

      {successMsg && (
        <p className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 py-2.5 px-3 rounded-lg">
          {successMsg}
        </p>
      )}
      {errorMsg && (
        <p className="text-center text-xs font-semibold text-red-700 bg-red-50 py-2.5 px-3 rounded-lg">
          {errorMsg}
        </p>
      )}
    </form>
  );
}
