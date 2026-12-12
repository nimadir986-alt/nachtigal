import { NextResponse } from "next/server";
import { LESSONS } from "@/data/lessons";
import { SERVICE_TRACKS } from "@/data/services";
import { STANDARDS_FAQ } from "@/data/standards";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface SuggestedLink {
  label: string;
  href: string;
}

function buildKnowledgeFallback(
  query: string,
  lang: "uz" | "en"
): { reply: string; links: SuggestedLink[] } {
  const q = query.toLowerCase();

  // 1. Konsultatsiya / Xizmatlar / Narx / Mijozlar
  if (
    /xizmat|autsors|narx|tarif|konsult|mijoz|service|price|bookkeep|audit|1c.*tikla/.test(
      q
    )
  ) {
    const servicesList = SERVICE_TRACKS.map(
      (s) => `• ${s.title[lang]} — ${s.description[lang]}`
    ).join("\n");
    return {
      reply:
        lang === "uz"
          ? `NACHTIGAL X.T Financial Group 3 ta asosiy yo‘nalishda xizmat ko‘rsatadi:\n\n${servicesList}\n\nBepul dastlabki tahlil (1C yoki QuickBooks) uchun ariza qoldirishingiz mumkin.`
          : `NACHTIGAL X.T Financial Group offers 3 core practice areas:\n\n${servicesList}\n\nYou can request a complimentary initial review of your 1C or QuickBooks file.`,
      links: [
        {
          label: lang === "uz" ? "Xizmatlar va Konsultatsiya" : "Services & Review",
          href: "/xizmatlar",
        },
        {
          label: lang === "uz" ? "Ariza qoldirish" : "Request Consultation",
          href: "/xizmatlar#konsultatsiya",
        },
      ],
    };
  }

  // 2. QuickBooks / US Trucking / Faktoring / IFTA / Driver
  if (/quickbooks|truck|factor|faktoring|driver|ifta|gaap|aqsh|usa/.test(q)) {
    const truckingLessons = LESSONS.filter((l) => l.module === "us_trucking");
    return {
      reply:
        lang === "uz"
          ? `AQSH logistika (US Trucking) kompaniyalari uchun eng muhim qoidalar:\n1) Faktoring tushumini neto emas, to‘liq Gross Revenue sifatida kiriting (2-3% Factoring Fee alohida xarajat bo‘ladi).\n2) Fuel card (EFS/Comdata/Wex) va Driver Settlement ushlanmalarini har hafta Dispatch jadvali bilan solishtiring.\n3) Truck Unit # bo‘yicha Class tracking yoqsangiz, IFTA va foyda nazorati aniq bo‘ladi.`
          : `Key QuickBooks Online rules for US Trucking:\n1) Always book full Gross Revenue and record the 2–3% Factoring Fee separately.\n2) Reconcile Fuel Cards and Driver Settlement deductions weekly against your Dispatch board.\n3) Use Class tracking per Truck Unit # for clear IFTA and unit profitability.`,
      links: [
        ...truckingLessons.map((l) => ({
          label: l.title[lang],
          href: `/darslar/${l.slug}`,
        })),
        {
          label: lang === "uz" ? "US Trucking Xizmati" : "US Trucking Service",
          href: "/xizmatlar",
        },
      ],
    };
  }

  // 3. 1C / BHMS / QQS / Soliq / Didox
  if (/1c|bhms|qqs|soliq|didox|provodka|4010|6410|6710|oylik|maosh/.test(q)) {
    return {
      reply:
        lang === "uz"
          ? `1C 8.3 va 21-son BHMS bo‘yicha asosiy mantiq:\n• Sotuv (QQS bilan): Debit 4010 → Credit 9010 + 6410.\n• Ish haqi hisoblash: Debit 9420/2010 → Credit 6710 (keyin JShDS 12% 6410 ga).\n• Oy yopilishida 6410, 4010 va 6010 schyotlarini Didox va My.soliq bilan tekshirib chiqing.`
          : `Core 1C 8.3 & Uzbekistan NAS #21 entries:\n• Sale with VAT: Debit 4010 → Credit 9010 + 6410.\n• Monthly payroll accrual: Debit 9420/2010 → Credit 6710.\n• Always reconcile 6410, 4010, and 6010 Trial Balance against Didox and My.soliq at month-end.`,
      links: [
        {
          label:
            lang === "uz"
              ? "1C 8.3 va Soliq provodkalari darsi"
              : "1C 8.3 & Tax Entries Lesson",
          href: "/darslar/1c-8-3-asosiy-soliq-provodkalari-bhms",
        },
        {
          label: lang === "uz" ? "1C bo‘yicha savol berish" : "Ask in Q&A",
          href: "/savol-javob?category=bhms_1c",
        },
      ],
    };
  }

  // 4. Debitorlik / Bad Debt / Cash Flow / P&L / FIFO / LIFO / IFRS
  if (/bad debt|debitor|qarz|cash flow|pul|foyda|fifo|lifo|ifrs|inventar|ombor/.test(q)) {
    const matched = LESSONS.filter((l) => {
      const text = `${l.title.uz} ${l.title.en} ${l.summary.uz}`.toLowerCase();
      return q
        .split(/\s+/)
        .some((w) => w.length > 2 && text.includes(w));
    }).slice(0, 2);

    const faqMatch = STANDARDS_FAQ[lang].find((f) =>
      q.includes("ifrs") || q.includes("lifo")
        ? f.q.toLowerCase().includes("ifrs") || f.q.toLowerCase().includes("lifo")
        : false
    );

    return {
      reply: faqMatch
        ? `${faqMatch.q}\n\n${faqMatch.a}`
        : lang === "uz"
          ? `Financial Accounting va IFRS bo‘yicha asosiy tamoyillar:\n• Allowance usulida umidsiz qarzni hisobdan chiqarish (Write-off) sof foydaga ta'sir qilmaydi, chunki xarajat oldindan zaxirada tan olingan.\n• P&L foyda ko‘rsatsa-da, pul debitorlik qarzi, ombor zaxirasi yoki asosiy vositalarda muzlab qolishi mumkin.\n• IFRS va BHMS da LIFO taqiqlangan — faqat FIFO yoki AVECO ishlatiladi.`
          : `Core Financial Accounting & IFRS rules:\n• Under the Allowance Method, writing off a bad debt does not reduce net profit on the write-off date.\n• Profit on P&L can differ from Cash Flow when cash sits in AR, inventory, or CapEx.\n• LIFO is prohibited under IFRS and NAS; only FIFO and Weighted Average are allowed.`,
      links:
        matched.length > 0
          ? matched.map((l) => ({ label: l.title[lang], href: `/darslar/${l.slug}` }))
          : [{ label: lang === "uz" ? "Barcha darslar" : "All Lessons", href: "/darslar" }],
    };
  }

  // 5. Ro'yxatdan o'tish / Savol-javob / Darslar
  if (/dars|o‘qi|oqi|kurs|savol|ro‘yxat|royxat|kirish|register|lesson|qa/.test(q)) {
    return {
      reply:
        lang === "uz"
          ? `Platformadan foydalanish:\n• Darslar bo‘limida Financial Accounting, 1C 8.3, QuickBooks Online va IFRS bo‘yicha bepul amaliy darslar bor.\n• Shaxsiy savol berish yoki mutaxassisdan javob olish uchun ro‘yxatdan o‘tib, Savol-Javob bo‘limiga yozishingiz mumkin.`
          : `Using the platform:\n• Visit Lessons for free modular guides on Financial Accounting, 1C 8.3, QuickBooks Online, and IFRS.\n• Register in Sign In to post public or client-private questions in the Q&A forum.`,
      links: [
        { label: lang === "uz" ? "Darslarni ochish" : "Open Lessons", href: "/darslar" },
        { label: lang === "uz" ? "Savol-Javob" : "Q&A Forum", href: "/savol-javob" },
        { label: lang === "uz" ? "Ro‘yxatdan o‘tish" : "Sign In / Register", href: "/kirish" },
      ],
    };
  }

  // Default helpful response
  return {
    reply:
      lang === "uz"
        ? `Assalomu alaykum! Men Nachtigal yordamchisiman. Sizga quyidagi mavzularda yordam bera olaman:\n• O‘zbekiston buxgalteriyasi (1C 8.3, QQS, BHMS)\n• AQSH logistika (US Trucking, QuickBooks Online, Faktoring, IFTA)\n• IFRS va standartlar farqi (FIFO/LIFO, Bad Debt, Cash Flow)\n• Xizmatlar, konsultatsiya va Savol-Javob bo‘limi\n\nAniqroq savolingizni yozing yoki quyidagi bo‘limlardan biriga o‘ting.`
        : `Hello! I am the Nachtigal Assistant. I can help you with:\n• Uzbekistan accounting (1C 8.3, VAT, NAS)\n• US Trucking bookkeeping (QuickBooks Online, Factoring, IFTA)\n• IFRS & Financial Accounting concepts\n• Client services and our Q&A forum`,
    links: [
      { label: lang === "uz" ? "Xizmatlar" : "Services", href: "/xizmatlar" },
      { label: lang === "uz" ? "Darslar" : "Lessons", href: "/darslar" },
      { label: lang === "uz" ? "Savol-Javob" : "Q&A Forum", href: "/savol-javob" },
    ],
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = String(body?.message ?? "").trim();
    const lang: "uz" | "en" = body?.lang === "en" ? "en" : "uz";
    const history: ChatMessage[] = Array.isArray(body?.history)
      ? body.history.slice(-6)
      : [];

    if (!message || message.length < 2) {
      return NextResponse.json(
        { error: "Savolingizni kiriting." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY?.trim();

    if (geminiKey) {
      const systemInstruction = `Siz NACHTIGAL X.T Financial Group saytining rasmiy AI yordamchisisiz.
Sohangiz: O'zbekiston buxgalteriyasi (BHMS, 21-son BHMS, 1C 8.3, QQS, Didox), AQSH logistika buxgalteriyasi (US GAAP, QuickBooks Online, US Trucking, Faktoring, Driver Settlement, IFTA) va IFRS (MHXS).
Sayt bo'limlari:
- /xizmatlar — Mijozlar uchun autsorsing va konsultatsiya
- /darslar — Amaliy buxgalteriya darslari
- /standartlar — BHMS, US GAAP va IFRS qiyosiy jadvali
- /savol-javob — Ro'yxatdan o'tganlar uchun savol-javob forumi
- /kirish — Ro'yxatdan o'tish va kirish
Qoidalar:
1. Foydalanuvchi qaysi tilda yozsa (${lang === "en" ? "English" : "O'zbekcha"}), shu tilda aniq, qisqa va professional javob bering.
2. Buxgalteriya javoblarida kerak bo'lsa Debit/Credit misol keltiring, lekin murakkab soliq masalalarida saytdagi /savol-javob yoki /xizmatlar orqali konsultatsiya olishni tavsiya qiling.`;

      const contents = [
        ...history.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        { role: "user", parts: [{ text: message }] },
      ];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents,
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 600,
            },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const aiText =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (aiText) {
          const fallback = buildKnowledgeFallback(message, lang);
          return NextResponse.json({
            reply: aiText,
            links: fallback.links.slice(0, 2),
            mode: "gemini",
          });
        }
      }
    }

    const fallback = buildKnowledgeFallback(message, lang);
    return NextResponse.json({
      reply: fallback.reply,
      links: fallback.links,
      mode: "knowledge_base",
    });
  } catch {
    return NextResponse.json(
      { error: "Yordamchi bilan bog‘lanishda xatolik." },
      { status: 500 }
    );
  }
}
