"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Send, Sparkles, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface SuggestedLink {
  label: string;
  href: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  links?: SuggestedLink[];
}

export function AiAssistant() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const starterPrompts =
    lang === "uz"
      ? [
          "1C da QQS provodkasi qanday?",
          "QuickBooks faktoring xatosi nima?",
          "Xizmatlar va konsultatsiya",
          "Darslarni qayerdan boshlay?",
        ]
      : [
          "How does 1C VAT entry work?",
          "QuickBooks factoring mistakes?",
          "Client services & consultation",
          "Where should I start lessons?",
        ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = { role: "user", content: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Xatolik");

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          links: data.links,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            lang === "uz"
              ? "Hozircha javob berishda xatolik bo‘ldi. Savolingizni Savol-Javob bo‘limiga yozishingiz mumkin."
              : "Something went wrong. You can ask directly in our Q&A forum.",
          links: [
            {
              label: lang === "uz" ? "Savol-Javob" : "Q&A Forum",
              href: "/savol-javob",
            },
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start">
      {/* Chat Panel */}
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 rounded-2xl bg-charcoal text-ivory border border-gold/40 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
          {/* Header */}
          <div className="burgundy-gradient px-4 py-3.5 border-b border-gold/25 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center">
                <span className="brand-serif text-gold font-bold text-sm">N</span>
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>Nachtigal AI</span>
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                </div>
                <div className="text-[10px] text-gold-light/90 tracking-wider uppercase">
                  BHMS • 1C • US GAAP • IFRS
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="p-4 space-y-3 overflow-y-auto flex-1 bg-ivory text-charcoal min-h-[240px]"
          >
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="rounded-2xl rounded-tl-sm bg-white border border-stone-200 p-3.5 text-xs sm:text-sm text-stone-700 leading-relaxed shadow-xs">
                  {lang === "uz"
                    ? "Assalomu alaykum! 1C, BHMS, US Trucking QuickBooks, darslar yoki xizmatlarimiz bo‘yicha savolingizni yozing — darhol yordam beraman."
                    : "Hello! Ask me anything about 1C, Uzbekistan NAS, US Trucking QuickBooks, our lessons, or services."}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-[11px] font-medium px-3 py-1.5 rounded-full bg-white border border-burgundy/25 text-burgundy hover:bg-burgundy hover:text-gold-light transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "burgundy-gradient text-white rounded-br-sm"
                        : "bg-white border border-stone-200 text-charcoal rounded-tl-sm shadow-xs"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-burgundy/10 text-burgundy hover:bg-burgundy hover:text-gold-light transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}

            {loading && (
              <div className="inline-block rounded-2xl rounded-tl-sm bg-white border border-stone-200 px-3.5 py-2 text-xs text-stone-500">
                {lang === "uz" ? "Javob tayyorlanmoqda..." : "Thinking..."}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 bg-white border-t border-stone-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "uz"
                  ? "Savolingizni yozing..."
                  : "Ask a question..."
              }
              className="flex-1 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-burgundy"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-xl burgundy-gradient text-gold-light hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating "N" Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Nachtigal AI Yordamchi"
        className="group flex items-center gap-2.5 rounded-full bg-charcoal border border-gold/60 p-1.5 pr-3.5 shadow-xl hover:border-gold transition-all cursor-pointer"
      >
        <span className="w-9 h-9 rounded-full burgundy-gradient border border-gold/50 flex items-center justify-center brand-serif text-gold font-bold text-lg group-hover:scale-105 transition-transform">
          N
        </span>
        <span className="text-xs font-semibold text-ivory tracking-wide">
          {open
            ? lang === "uz"
              ? "Yopish"
              : "Close"
            : lang === "uz"
              ? "AI Yordamchi"
              : "AI Assistant"}
        </span>
      </button>
    </div>
  );
}
