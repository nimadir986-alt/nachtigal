"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { ONBOARDING_STEPS, SERVICE_TRACKS } from "@/data/services";
import { ConsultationForm } from "./ConsultationForm";

export function ServicesView() {
  const { lang } = useLanguage();
  const [selectedService, setSelectedService] = useState(
    "Mahalliy buxgalteriya (BHMS & 1C)"
  );

  const mapServiceValue = (id: string) => {
    if (id === "us-gaap") return "US Logistics / QuickBooks Online (US GAAP)";
    if (id === "ifrs") return "IFRS Transformatsiya / Konsalting";
    return "Mahalliy buxgalteriya (BHMS & 1C)";
  };

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="burgundy-gradient text-ivory py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            {lang === "uz" ? "Mijozlar bo‘limi • B2B" : "Client Portal • B2B Services"}
          </span>
          <h1 className="brand-serif text-4xl sm:text-5xl font-bold text-white max-w-3xl">
            {lang === "uz"
              ? "Biznesingiz ko‘lamiga mos buxgalteriya autsorsingi va soliq xavfsizligi"
              : "Accounting Outsourcing & Tax Compliance Tailored to Your Scale"}
          </h1>
          <p className="text-stone-200/90 max-w-2xl text-sm sm:text-base">
            {lang === "uz"
              ? "O‘zbekistondagi MChJ va YaTTlardan tortib AQSH bozorida ishlovchi logistika kompaniyalarigacha — har bir mijoz bilan alohida shartnoma va shaffof hisobot asosida ishlaymiz."
              : "From local Uzbekistan LLCs to US trucking carriers — every client engagement runs on dedicated accounting standards and transparent monthly close."}
          </p>
        </div>
      </section>

      {/* 3 Service Tracks */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-3 gap-7">
          {SERVICE_TRACKS.map((track) => {
            const isFeatured = Boolean(track.featured);
            return (
              <div
                key={track.id}
                className={`rounded-2xl p-7 border card-hover flex flex-col justify-between relative ${
                  isFeatured
                    ? "burgundy-gradient text-ivory border-gold/50 shadow-xl"
                    : "bg-white text-charcoal border-stone-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold brand-serif text-xl ${
                        isFeatured
                          ? "bg-gold/20 text-gold"
                          : "bg-burgundy/10 text-burgundy"
                      }`}
                    >
                      {track.code}
                    </div>
                    {track.badge && (
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isFeatured
                            ? "bg-gold/20 border border-gold/40 text-gold-light"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {track.badge[lang]}
                      </span>
                    )}
                  </div>

                  <h2
                    className={`brand-serif text-2xl font-bold ${
                      isFeatured ? "text-white" : "text-charcoal"
                    }`}
                  >
                    {track.title[lang]}
                  </h2>
                  <p
                    className={`text-sm mt-2.5 leading-relaxed ${
                      isFeatured ? "text-stone-200/90" : "text-stone-600"
                    }`}
                  >
                    {track.description[lang]}
                  </p>

                  <div
                    className={`mt-4 px-3 py-2 rounded-xl text-xs ${
                      isFeatured
                        ? "bg-white/10 text-gold-light"
                        : "bg-stone-50 text-stone-600"
                    }`}
                  >
                    <strong>{lang === "uz" ? "Kimlar uchun: " : "Best for: "}</strong>
                    {track.idealFor[lang]}
                  </div>

                  <ul
                    className={`mt-5 space-y-2.5 text-sm border-t pt-5 ${
                      isFeatured
                        ? "text-stone-200 border-gold/20"
                        : "text-stone-700 border-stone-100"
                    }`}
                  >
                    {track.deliverables[lang].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isFeatured ? "text-gold" : "text-burgundy"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-7 pt-4 border-t ${
                    isFeatured ? "border-gold/20" : "border-stone-100"
                  }`}
                >
                  <a
                    href="#konsultatsiya"
                    onClick={() => setSelectedService(mapServiceValue(track.id))}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                      isFeatured
                        ? "text-gold hover:text-gold-light"
                        : "text-burgundy hover:text-gold-dark"
                    }`}
                  >
                    <span>{track.ctaLabel[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Onboarding Steps */}
      <section className="py-14 bg-stone-100/80 border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-burgundy">
              {lang === "uz" ? "Hamkorlik jarayoni" : "Client Onboarding"}
            </span>
            <h2 className="brand-serif text-3xl font-bold text-charcoal mt-2">
              {lang === "uz"
                ? "Ishni qanday boshlaymiz?"
                : "How We Get Started Together"}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {ONBOARDING_STEPS[lang].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white p-6 border border-stone-200"
              >
                <div className="brand-serif text-3xl font-bold text-gold-dark">
                  {item.step}
                </div>
                <h3 className="brand-serif text-xl font-bold text-charcoal mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="konsultatsiya" className="pt-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-burgundy">
              {lang === "uz" ? "Bepul dastlabki tahlil" : "Free Initial Review"}
            </span>
            <h2 className="brand-serif text-3xl sm:text-4xl font-bold text-charcoal">
              {lang === "uz"
                ? "Kompaniyangiz hisobini mutaxassisga topshiring"
                : "Get a Tailored Proposal for Your Business"}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              {lang === "uz"
                ? "Ma'lumotlaringizni qoldiring — 1C bazangiz yoki QuickBooks Online hisobingiz bo‘yicha aniq taklif beramiz. Agar savolingiz qisqa bo‘lsa, Savol-Javob bo‘limidan ham foydalanishingiz mumkin."
                : "Leave your details for a tailored review of your 1C or QuickBooks Online setup. For quick questions, you can also use our Q&A forum."}
            </p>
            <div className="pt-2">
              <Link
                href="/savol-javob"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-burgundy hover:text-gold-dark"
              >
                <span>
                  {lang === "uz"
                    ? "Mijozlar uchun Savol-Javob bo‘limiga o‘tish"
                    : "Go to Client & Community Q&A"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm key={selectedService} defaultService={selectedService} />
          </div>
        </div>
      </section>
    </div>
  );
}
