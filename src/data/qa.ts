export type QuestionCategory = "bhms_1c" | "us_gaap" | "ifrs" | "lessons";
export type ProfileRole = "user" | "client" | "expert";

export interface QuestionAuthor {
  full_name: string;
  role: ProfileRole;
  company_name?: string | null;
}

export interface AnswerItem {
  id: string;
  question_id: string;
  author_id: string;
  body: string;
  is_accepted: boolean;
  created_at: string;
  author?: QuestionAuthor;
}

export interface QuestionItem {
  id: string;
  author_id: string;
  title: string;
  body: string;
  category: QuestionCategory;
  is_private: boolean;
  is_resolved: boolean;
  created_at: string;
  author?: QuestionAuthor;
  answers_count?: number;
  answers?: AnswerItem[];
}

export const QA_CATEGORIES: Record<
  QuestionCategory | "all",
  { uz: string; en: string }
> = {
  all: { uz: "Barcha savollar", en: "All Questions" },
  bhms_1c: { uz: "1C & BHMS / Soliq", en: "1C & Local Tax (NAS)" },
  us_gaap: { uz: "US Trucking & QuickBooks", en: "US Trucking & QuickBooks" },
  ifrs: { uz: "IFRS & Moliyaviy tahlil", en: "IFRS & Financial Analysis" },
  lessons: { uz: "Darslar bo‘yicha", en: "About Lessons" },
};

// Supabase ulanmaguncha namuna sifatida ko'rsatiladigan savol-javoblar
export const SAMPLE_QUESTIONS: QuestionItem[] = [
  {
    id: "sample-1",
    author_id: "sample-user-1",
    title: "1C 8.3 da import tovar kelganda bojxona QQSi qaysi schyotda aks ettiriladi?",
    body: "Xitoydan tovar import qildik, GTD rasmiylashtirildi. Bojxona to‘lovi va QQS ni 1C da to‘g‘ri kiritish tartibi qanday bo‘ladi? Qaysi hujjat orqali qilinadi?",
    category: "bhms_1c",
    is_private: false,
    is_resolved: true,
    created_at: "2026-12-08T10:00:00Z",
    author: { full_name: "Sardorbek M.", role: "client", company_name: "Atlas Trade MChJ" },
    answers_count: 1,
    answers: [
      {
        id: "sample-ans-1",
        question_id: "sample-1",
        author_id: "expert-1",
        body: "1C 8.3 da asosiy 'Поступление товаров и услуг' hujjatini kiritgandan so‘ng, uning asosida 'ГТД по импорту' hujjati yaratiladi. Bojxona QQS summasi 4410 (Byudjetga avans / hisobga olinadigan QQS) va 6990/6410 orqali o‘tib, keyin hisobga olish (зачет НДС) ga tushadi. Bojxona boji esa tovar tannarxiga (2910) qo‘shiladi.",
        is_accepted: true,
        created_at: "2026-12-08T12:30:00Z",
        author: { full_name: "Nachtigal Ekspert", role: "expert" },
      },
    ],
  },
  {
    id: "sample-2",
    author_id: "sample-user-2",
    title: "QuickBooks Online da Owner-Operator haydovchiga 88% to‘langanda 1099-NEC qanday chiqadi?",
    body: "AQSHda trucking kompaniyamiz bor. Owner-operator gross dan 88% oladi, lekin undan fuel va insurance ushlab qolinadi. Yil oxirida CPA 1099-NEC ni qaysi summadan chiqarishi kerak?",
    category: "us_gaap",
    is_private: false,
    is_resolved: true,
    created_at: "2026-12-10T09:15:00Z",
    author: { full_name: "Dilshod K.", role: "client", company_name: "Eagle Freight LLC" },
    answers_count: 1,
    answers: [
      {
        id: "sample-ans-2",
        question_id: "sample-2",
        author_id: "expert-1",
        body: "1099-NEC odatda haqiqatda haydovchiga to‘langan va settlement bo‘yicha unga tegishli bo‘lgan kontrakt summasi asosida shakllanadi (fuel/insurance reimbursable deduction sifatida to‘g‘ri hisobvaraqda yuritilishi shart). QuickBooks da 'Contractors' bo‘limida har bir owner-operator ni Vendor qilib bog‘lab, faqat tegishli expense/COGS accountlarni 1099 mapping ga kiritish kerak.",
        is_accepted: true,
        created_at: "2026-12-10T11:40:00Z",
        author: { full_name: "Nachtigal Ekspert", role: "expert" },
      },
    ],
  },
  {
    id: "sample-3",
    author_id: "sample-user-3",
    title: "1-darsdagi Bad Debt Expense: Soliq hisobida ham xuddi shunday chegirma qilinadimi?",
    body: "US GAAP da Allowance Method bilan oldindan zaxira yaratishni tushundim. O‘zbekiston Soliq kodeksi bo‘yicha foyda solig‘ini hisoblashda dargumon qarzlar rezervi xarajatga olinadimi?",
    category: "lessons",
    is_private: false,
    is_resolved: true,
    created_at: "2026-12-11T14:20:00Z",
    author: { full_name: "Madina R.", role: "user" },
    answers_count: 1,
    answers: [
      {
        id: "sample-ans-3",
        question_id: "sample-3",
        author_id: "expert-1",
        body: "Ajoyib savol! Buxgalteriya hisobida (21-son BHMS) dargumon qarzlar rezervi yaratish mumkin, lekin O‘zbekiston Soliq kodeksiga ko‘ra oddiy korxonalar uchun bu rezerv soliq bazasidan chegirma qilinmaydi — faqat da'vo muddati o‘tgan yoki sud qarori bilan umidsiz deb topilgan qarzlar belgilangan tartibda hisobdan chiqarilganda chegiriladi. Bu esa vaqtinchalik farq (Deferred Tax) ni yuzaga keltiradi.",
        is_accepted: true,
        created_at: "2026-12-11T16:05:00Z",
        author: { full_name: "Nachtigal Ekspert", role: "expert" },
      },
    ],
  },
];
