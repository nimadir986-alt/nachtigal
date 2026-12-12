"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (typeof dictionaries)[Lang];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLang = "uz",
  children,
}: {
  initialLang?: Lang;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const saved = document.cookie.split("; ").find((part) => part.startsWith("nachtigal_lang="))?.split("=")[1];
    if (saved === "en" || saved === "uz") {
      document.documentElement.lang = saved;
      const frame = window.requestAnimationFrame(() => setLangState(saved));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.cookie = `nachtigal_lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = next;
  };

  const toggleLang = () => {
    setLang(lang === "uz" ? "en" : "uz");
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: dictionaries[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}
