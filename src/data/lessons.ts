export type LessonModule = "fa" | "bhms_1c" | "us_trucking" | "ifrs";

export interface Lesson {
  slug: string;
  order: number;
  module: LessonModule;
  level: { uz: string; en: string };
  duration: { uz: string; en: string };
  badge: string;
  title: { uz: string; en: string };
  summary: { uz: string; en: string };
  seoKeywords: string[];
  sections: {
    heading: { uz: string; en: string };
    paragraphs: { uz: string[]; en: string[] };
  }[];
  journalEntries?: {
    label: { uz: string; en: string };
    debit: string;
    credit: string;
    note: { uz: string; en: string };
  }[];
  keyTakeaway: { uz: string; en: string };
}

export const MODULE_LABELS: Record<
  LessonModule | "all",
  { uz: string; en: string; descUz: string; descEn: string }
> = {
  all: {
    uz: "Barcha darslar",
    en: "All Lessons",
    descUz: "Moliyaviy hisob, 1C, QuickBooks va IFRS bo‘yicha barcha amaliy qo‘llanmalar.",
    descEn: "All practical lessons across Financial Accounting, 1C, QuickBooks, and IFRS.",
  },
  fa: {
    uz: "Financial Accounting (FA)",
    en: "Financial Accounting (FA)",
    descUz: "Debitorlik qarzlari, Accrual tamoyili, Cash Flow va P&L asoslari.",
    descEn: "Accounts receivable, accrual accounting, Cash Flow vs P&L fundamentals.",
  },
  bhms_1c: {
    uz: "BHMS & 1C 8.3",
    en: "NAS (BHMS) & 1C 8.3",
    descUz: "O‘zbekiston Soliq kodeksi, 21-son BHMS provodkalari va Didox amaliyoti.",
    descEn: "Uzbekistan Tax Code, NAS #21 journal entries, and 1C 8.3 workflows.",
  },
  us_trucking: {
    uz: "US Trucking & QuickBooks",
    en: "US Trucking & QuickBooks",
    descUz: "Faktoring, Driver Settlement, Fuel Card, IFTA va QuickBooks Online.",
    descEn: "Factoring, Driver Settlement, Fuel Cards, IFTA, and QuickBooks Online.",
  },
  ifrs: {
    uz: "IFRS & Inventar",
    en: "IFRS & Inventory",
    descUz: "FIFO, Weighted Average, LIFO farqlari va xalqaro standartlar.",
    descEn: "FIFO, Weighted Average, LIFO rules, and international reporting.",
  },
};

export const LESSONS: Lesson[] = [
  {
    slug: "debitorlik-qarzlari-bad-debt-allowance",
    order: 1,
    module: "fa",
    level: { uz: "Asosiy dars", en: "Core Lesson" },
    duration: { uz: "4 daqiqa", en: "4 min read" },
    badge: "US GAAP & BHMS",
    title: {
      uz: "Debitorlik qarzlari va Bad Debt Expense: Hisobdan chiqarish foydaga ta'sir qiladimi?",
      en: "Accounts Receivable & Bad Debt Expense: Does a Write-Off Affect Net Profit?",
    },
    summary: {
      uz: "Allowance usulida umidsiz qarzni hisobdan chiqarganda (Write-off) nima uchun Net Accounts Receivable va sof foyda o‘zgarmasligini amaliy provodkalarda ko‘ramiz.",
      en: "Learn why writing off an uncollectible invoice under the Allowance Method leaves Net Accounts Receivable and net income unchanged.",
    },
    seoKeywords: [
      "debitorlik qarzlari buxgalteriya",
      "bad debt expense uzbek",
      "allowance method provodka",
      "21-son bhms",
    ],
    sections: [
      {
        heading: {
          uz: "Muammo: Qarz hisobdan chiqarilganda foyda kamayadimi?",
          en: "The Misconception: Does Write-Off Hit Profit Today?",
        },
        paragraphs: {
          uz: [
            "Ko‘pchilik tadbirkorlar mijoz qarzini to‘lamay ketganda, aynan o‘sha kungi foyda kamayadi deb o‘ylaydi. Ammo xalqaro standartlarda (US GAAP / IFRS) va O‘zbekistonning 21-son BHMS tizimida Allowance Method (Zaxira usuli) qo‘llaniladi.",
            "Bu usulning mohiyati shundaki, xarajat (Bad Debt Expense) mijoz bankrot bo‘lgan kuni emas, balki sotuv amalga oshgan davr oxirida oldindan baholab tan olinadi (Matching Principle).",
          ],
          en: [
            "Many business owners assume profit drops on the exact day a customer defaults. However, under US GAAP, IFRS, and Uzbekistan NAS #21, the Allowance Method is required.",
            "Under the Matching Principle, estimated uncollectible credit losses are recorded as Bad Debt Expense in the same period the revenue is earned—not months later when the write-off occurs.",
          ],
        },
      },
      {
        heading: {
          uz: "2 bosqichli hisob mexanizmi",
          en: "Two-Step Accounting Mechanism",
        },
        paragraphs: {
          uz: [
            "1-bosqich (Davr oxirida baholash / Estimating): Kompaniya oldingi tajribasidan kelib chiqib qancha qarz qaytmasligini hisoblaydi va zaxira yaratadi. Aynan shu bosqichda P&L (Foyda va zarar hisoboti) da xarajat ko‘rinadi.",
            "2-bosqich (Aniq qarzni hisobdan chiqarish / Write-off): Mijoz to‘lamasligi aniq bo‘lganda, xarajat qayta yozilmaydi — yaratilgan zaxira hisobidan debitorlik qarzi yopiladi.",
          ],
          en: [
            "Step 1 (Period-End Estimate): At period close, management estimates expected credit losses and records Bad Debt Expense. This is when net profit is reduced.",
            "Step 2 (Specific Write-Off): When a specific invoice is confirmed uncollectible, no new expense is recorded—the Allowance balance absorbs the Accounts Receivable balance.",
          ],
        },
      },
    ],
    journalEntries: [
      {
        label: { uz: "1. Zaxira yaratish (Davr oxiri)", en: "1. Recording Estimate (Period End)" },
        debit: "Bad Debt Expense ($1,000)",
        credit: "Allowance for Doubtful Accounts ($1,000)",
        note: {
          uz: "Foyda kamayadi, Balance Sheet da Net AR kamayadi.",
          en: "Reduces net income and lowers Net AR on the Balance Sheet.",
        },
      },
      {
        label: { uz: "2. Umidsiz qarzni yopish (Write-off)", en: "2. Writing Off Specific Debt" },
        debit: "Allowance for Doubtful Accounts ($400)",
        credit: "Accounts Receivable ($400)",
        note: {
          uz: "Aktiv ham, kontra-aktiv ham $400 ga kamayadi — sof foyda o‘zgarmaydi!",
          en: "Both Asset and Contra-Asset drop by $400 — Net AR and profit stay unchanged!",
        },
      },
    ],
    keyTakeaway: {
      uz: "Write-off paytida ham aktiv (AR), ham kontra-aktiv (Allowance) bir xil summaga kamayadi. Shu sababli Net Accounts Receivable (Sof debitorlik qarzi) va sof foyda o‘zgarmaydi.",
      en: "During a write-off, both Accounts Receivable and the Allowance decrease by the exact same amount, leaving Net Accounts Receivable and Net Income unchanged.",
    },
  },
  {
    slug: "us-trucking-quickbooks-faktoring-driver-settlement",
    order: 2,
    module: "us_trucking",
    level: { uz: "Amaliy dars", en: "Practical Lesson" },
    duration: { uz: "5 daqiqa", en: "5 min read" },
    badge: "US Trucking • QBO",
    title: {
      uz: "US Logistika kompaniyalarida QuickBooks Online: Faktoring va Driver Settlement xatolari",
      en: "QuickBooks Online for US Trucking: Factoring & Driver Settlement Mistakes",
    },
    summary: {
      uz: "Faktoring komissiyasini (2-3%) to‘g‘ri kiritmaslik va haydovchi oyligidan ushlanmalarni noto‘g‘ri aks ettirish P&L hisobotini qanday buzishini ko‘rib chiqamiz.",
      en: "See how misrecording factoring fees (2-3%) and driver escrow/fuel deductions distorts Gross Revenue and Net Profit in QuickBooks Online.",
    },
    seoKeywords: [
      "quickbooks online darslari",
      "us trucking bookkeeping",
      "faktoring quickbooks",
      "driver settlement buxgalteriya",
    ],
    sections: [
      {
        heading: {
          uz: "1. Faktoring tushumini neto kiritish xatosi",
          en: "1. Recording Net Factoring Deposits as Revenue",
        },
        paragraphs: {
          uz: [
            "AQSHda yuk tashish (Carrier) kompaniyasi $2,000 lik yukni bajarganda, faktoring kompaniyasi 3% ($60) komissiya ushlab qolib, bank hisobiga $1,940 o‘tkazadi.",
            "Ko‘p boshlovchi buxgalterlar bank ko‘chirmasidan to‘g‘ridan-to‘g‘ri $1,940 ni Income deb kiritadi. Natijada yalpi daromad (Gross Revenue) sun'iy kamayadi, haqiqiy faktoring xarajati esa P&L da ko‘rinmay qoladi.",
          ],
          en: [
            "When a US carrier hauls a $2,000 load and uses factoring with a 3% fee ($60), the bank receives $1,940.",
            "Recording only $1,940 straight from the bank feed understates Gross Revenue and hides your true Factoring Fee expense—making CPA tax review and broker comparisons inaccurate.",
          ],
        },
      },
      {
        heading: {
          uz: "2. Fuel Card va Driver Settlement ushlanmalari",
          en: "2. Fuel Cards, Escrow & Driver Deductions",
        },
        paragraphs: {
          uz: [
            "Owner-operator yoki company driver uchun yoqilg‘i (Fuel Card), sug‘urta (Occupational Accident / Cargo) va escrow ushlanmalari haydovchi hisob-kitobida (Settlement) alohida aks ettirilishi shart.",
            "Har hafta yakunida Dispatch jadvali (Rate Confirmation) bilan QuickBooks Online bank ko‘chirmasini (Reconciliation) solishtirish yo‘qolgan yuk pullarini darhol aniqlashga yordam beradi.",
          ],
          en: [
            "Fuel card charges, insurance deductions, and escrow reserves for owner-operators must be split cleanly on each Driver Settlement rather than dumped into generic payroll.",
            "Reconciling your weekly Dispatch board against QuickBooks Online bank feeds prevents missed detention, layover, or short-paid broker invoices.",
          ],
        },
      },
    ],
    journalEntries: [
      {
        label: { uz: "Faktoring orqali tushum (To‘g‘ri usul)", en: "Factoring Deposit (Correct Entry)" },
        debit: "Checking Bank ($1,940) + Factoring Fee Expense ($60)",
        credit: "Trucking Gross Revenue / AR ($2,000)",
        note: {
          uz: "Gross Revenue to‘liq $2,000 ko‘rinadi, $60 komissiya alohida nazoratda bo‘ladi.",
          en: "Gross Revenue reflects full $2,000 while $60 Factoring Fee is tracked separately.",
        },
      },
    ],
    keyTakeaway: {
      uz: "Har hafta yakunida Dispatch jadvali bilan QuickBooks bank ko‘chirmasini (Reconciliation) solishtirib boring va faktoring komissiyasini hech qachon daromaddan ayirib tashlab yozmang.",
      en: "Always record Gross Revenue before factoring fees and reconcile QuickBooks bank feeds against your weekly Dispatch board.",
    },
  },
  {
    slug: "fifo-weighted-average-lifo-farqlari",
    order: 3,
    module: "ifrs",
    level: { uz: "Asosiy dars", en: "Core Lesson" },
    duration: { uz: "3 daqiqa", en: "3 min read" },
    badge: "Inventory & COGS",
    title: {
      uz: "FIFO, Weighted Average va LIFO: Nima uchun IFRS va BHMS da LIFO taqiqlangan?",
      en: "FIFO, Weighted Average & LIFO: Why IFRS and NAS Prohibit LIFO",
    },
    summary: {
      uz: "Inflyatsiya sharoitida tovar tannarxini (COGS) baholash usullari sof foyda va soliq bazasiga qanday ta'sir qilishini tahlil qilamiz.",
      en: "Analyze how inventory costing methods impact Cost of Goods Sold (COGS), ending inventory, and taxable profit during inflation.",
    },
    seoKeywords: [
      "fifo lifo farqi",
      "tovar tannarxi cogs",
      "ifrs ias 2 inventory",
      "bhms ombor hisobi",
    ],
    sections: [
      {
        heading: {
          uz: "Tovar tannarxini hisoblashning 3 ta usuli",
          en: "Three Core Inventory Costing Methods",
        },
        paragraphs: {
          uz: [
            "FIFO (First-In, First-Out): Birinchi kirgan tovar birinchi sotiladi. O‘zbekiston (BHMS), IFRS (IAS 2) va US GAAP da ruxsat etilgan.",
            "Weighted Average (O‘rtacha tortilgan qiymat / AVECO): Har bir kirimdan keyin ombordagi tovarning o‘rtacha narxi qayta hisoblanadi.",
            "LIFO (Last-In, First-Out): Oxirgi kirgan qimmat tovar birinchi sotiladi. Faqat AQSH (US GAAP) da ruxsat etilgan.",
          ],
          en: [
            "FIFO (First-In, First-Out): Oldest inventory costs move to COGS first. Permitted under Uzbekistan NAS, IFRS (IAS 2), and US GAAP.",
            "Weighted Average: Recalculates an average unit cost after purchases. Widely used in 1C and ERP systems.",
            "LIFO (Last-In, First-Out): Most recent inventory costs move to COGS first. Allowed only under US GAAP.",
          ],
        },
      },
      {
        heading: {
          uz: "Nima uchun IFRS va BHMS LIFO ni taqiqlagan?",
          en: "Why Do IFRS and NAS Prohibit LIFO?",
        },
        paragraphs: {
          uz: [
            "Narxlar oshib borayotgan (inflyatsiya) davrda LIFO usuli yangi qimmat narxlarni tannarxga (COGS) chiqarib, foydani va to‘lanadigan soliqni kamaytirib ko‘rsatadi.",
            "Buning natijasida balansdagi (Balance Sheet) ombor qoldig‘i juda eski, real bozor narxidan yiroq qiymatda qolib ketadi. IFRS balans aniqligini ustun qo‘ygani uchun LIFO ni taqiqlaydi.",
          ],
          en: [
            "During rising prices, LIFO pushes higher recent costs into COGS, lowering reported net income and tax liability.",
            "However, it leaves outdated historical costs on the Balance Sheet. Because IFRS prioritizes faithful Balance Sheet valuation, IAS 2 bans LIFO.",
          ],
        },
      },
    ],
    keyTakeaway: {
      uz: "Inflyatsiya sharoitida FIFO ko‘proq foyda va real balans qoldig‘ini ko‘rsatadi; LIFO esa faqat US GAAP da soliqni optimallashtirish uchun qo‘llaniladi.",
      en: "In inflation, FIFO shows higher net profit and realistic ending inventory; LIFO is unique to US GAAP.",
    },
  },
  {
    slug: "foyda-bor-lekin-pul-yoq-pl-vs-cash-flow",
    order: 4,
    module: "fa",
    level: { uz: "Biznes egasi uchun", en: "For Business Owners" },
    duration: { uz: "4 daqiqa", en: "4 min read" },
    badge: "Cash Flow vs P&L",
    title: {
      uz: "Hisobotda foyda bor, lekin kassada pul yo‘q: P&L va Cash Flow farqi",
      en: "Profit on Paper, Zero Cash in the Bank: P&L vs Cash Flow",
    },
    summary: {
      uz: "Accrual (hisoblash) tamoyili asosida yuritiladigan buxgalteriyada naqd pul oqimini nazorat qilishning 3 ta asosiy sababi va yechimi.",
      en: "Understand the 3 main places cash gets trapped in accrual-based accounting and how to monitor Cash Flow alongside P&L.",
    },
    seoKeywords: [
      "cash flow va foyda farqi",
      "accrual accounting uzbek",
      "pul oqimi hisoboti",
      "buxgalteriya hisobi asoslari",
    ],
    sections: [
      {
        heading: {
          uz: "Nima uchun foyda va pul oqimi bir xil emas?",
          en: "Why Net Profit Does Not Equal Cash",
        },
        paragraphs: {
          uz: [
            "Tadbirkorlarning eng ko‘p beradigan savoli: 'Buxgalter 50 mln so‘m foyda ko‘rsatyapti, lekin hisob raqamda pul yo‘q — pul qayerda?'",
            "Buning sababi Accrual Accounting (Hisoblash tamoyili): daromad pul tushganda emas, yuk yetkazib berilganda (schet-faktura yozilganda) tan olinadi.",
          ],
          en: [
            "The #1 question business owners ask: 'My P&L shows $20,000 profit, so why is the bank account empty?'",
            "The answer lies in Accrual Accounting: revenue is recognized when earned (invoiced/delivered), not necessarily when cash arrives.",
          ],
        },
      },
      {
        heading: {
          uz: "Pul qayerda 'muzlab' qoladi?",
          en: "Where Does Cash Get Trapped?",
        },
        paragraphs: {
          uz: [
            "1) Debitorlik qarzlarida: Sotuv bo‘lgan, foyda yozilgan, lekin mijoz hali pul o‘tkazmagan.",
            "2) Ombor zaxiralarida: Naqd pulga katta hajmda tovar sotib olingan — u sotilmaguncha P&L da xarajat bo‘lib ko‘rinmaydi, lekin pul chiqib ketgan.",
            "3) Asosiy vositalar va kredit asosiy qarzi: Texnika/uskuna xaridi birdaniga P&L ga tushmaydi (faqat amortizatsiya tushadi), kreditning asosiy qismini to‘lash ham P&L da xarajat emas, lekin kassadan pul kamayadi.",
          ],
          en: [
            "1) Accounts Receivable: Sales are booked as profit, but customers haven't paid yet.",
            "2) Inventory Buildup: Cash was spent stocking goods, which sit on the Balance Sheet until sold.",
            "3) CapEx & Loan Principal: Buying equipment or paying down loan principal reduces cash immediately without appearing directly as a single P&L expense.",
          ],
        },
      },
    ],
    keyTakeaway: {
      uz: "P&L sizga biznes rentabelligini, Cash Flow esa tirik qolish (likvidlik) qobiliyatini ko‘rsatadi. Har oy ikkalasini birga tahlil qiling.",
      en: "P&L measures profitability; Cash Flow measures liquidity and survival. Always review both reports together every month.",
    },
  },
  {
    slug: "1c-8-3-asosiy-soliq-provodkalari-bhms",
    order: 5,
    module: "bhms_1c",
    level: { uz: "1C Amaliyot", en: "1C Practice" },
    duration: { uz: "5 daqiqa", en: "5 min read" },
    badge: "1C 8.3 • BHMS",
    title: {
      uz: "1C 8.3 va BHMS: QQS, Aylanma soliq va Ish haqi provodkalari mantiqi",
      en: "1C 8.3 & Uzbekistan NAS: VAT, Turnover Tax & Payroll Entries",
    },
    summary: {
      uz: "O‘zbekiston hisobvaraqlar rejasi (21-son BHMS) bo‘yicha 6410, 6710, 4010 va 9010 schyotlarining o‘zaro bog‘liqligini oddiy misolda o‘rganing.",
      en: "Master how core Uzbekistan Chart of Accounts codes (6410, 6710, 4010, 9010) connect inside 1C 8.3.",
    },
    seoKeywords: [
      "1c buxgalteriya darslari",
      "1c 8.3 provodkalar",
      "qqs provodka uzbekistan",
      "21-son bhms schyotlar rejasi",
    ],
    sections: [
      {
        heading: {
          uz: "21-son BHMS da schyotlar qanday ishlaydi?",
          en: "How the Uzbekistan Chart of Accounts Works",
        },
        paragraphs: {
          uz: [
            "1C 8.3 da hujjatlar avtomatik provodka beradi, lekin xato chiqqanda uni topish uchun schyotlar mantiqini bilish shart.",
            "4010 (Xaridorlardan olinadigan schyotlar) aktiv hisobvaraq bo‘lsa, 6410 (Byudjetga to‘lovlar bo‘yicha qarz — QQS/Soliq) va 6710 (Mehnat haqi bo‘yicha hisob-kitoblar) passiv majburiyat hisobvaraqlardir.",
          ],
          en: [
            "1C 8.3 posts journal entries automatically from documents, yet troubleshooting discrepancies requires understanding the underlying account logic.",
            "4010 tracks Trade Receivables (Asset), while 6410 tracks Tax Payables (Liability) and 6710 tracks Payroll Payables (Liability).",
          ],
        },
      },
    ],
    journalEntries: [
      {
        label: { uz: "Tovar sotish (QQS bilan)", en: "Sale with VAT (Uzbekistan)" },
        debit: "4010 — Xaridor qarzi",
        credit: "9010 — Sotishdan daromad & 6410 — QQS",
        note: {
          uz: "Didox EHF tasdiqlanganda 1C da sotuv hujjati bilan birga shakllanadi.",
          en: "Posted upon electronic invoice (Didox) confirmation.",
        },
      },
      {
        label: { uz: "Xodim oyligini hisoblash", en: "Accruing Monthly Payroll" },
        debit: "9420 / 2010 — Ish haqi xarajati",
        credit: "6710 — Xodimga majburiyat",
        note: {
          uz: "Keyingi qadamda 6710 dan JShDS (12%) 6410 ga ushlab qolinadi.",
          en: "12% PIT is subsequently withheld from 6710 into 6410.",
        },
      },
    ],
    keyTakeaway: {
      uz: "Oy yopilishida (Закрытие месяца) 6410, 4010 va 6010 schyotlari bo‘yicha aylanma-saldoni (OSV) Didox va My.soliq bilan solishtirish majburiy odat bo‘lishi kerak.",
      en: "At month-end close, always reconcile Trial Balance (OSV) accounts 6410, 4010, and 6010 against Didox and My.soliq.",
    },
  },
  {
    slug: "us-trucking-ifta-va-fuel-tax-hisobi",
    order: 6,
    module: "us_trucking",
    level: { uz: "US Logistics", en: "US Logistics" },
    duration: { uz: "4 daqiqa", en: "4 min read" },
    badge: "IFTA & Compliance",
    title: {
      uz: "US Trucking da IFTA hisoboti va yoqilg‘i xarajatlarini QuickBooks da nazorat qilish",
      en: "IFTA Reporting & Fuel Expense Controls in QuickBooks Online",
    },
    summary: {
      uz: "Har chorakda topshiriladigan IFTA yoqilg‘i solig‘i uchun shtatlar bo‘yicha mil va gallon hisobini buxgalteriya bilan qanday bog‘lash kerak?",
      en: "How to align quarterly IFTA state mileage and fuel gallon logs with your QuickBooks Online fuel expense ledger.",
    },
    seoKeywords: [
      "ifta hisobot uzbek",
      "us trucking fuel card quickbooks",
      "logistics accounting usa",
    ],
    sections: [
      {
        heading: {
          uz: "IFTA nima uchun buxgalteriya bilan bog‘liq?",
          en: "Why IFTA Connects Directly to Your Books",
        },
        paragraphs: {
          uz: [
            "IFTA (International Fuel Tax Agreement) — AQSH shtatlari o‘rtasida yurgan yuk mashinalari uchun choraklik yoqilg‘i solig‘i hisoboti.",
            "QuickBooks da har bir yuk mashinasi (Unit / Truck) bo‘yicha Class yoki Location yoqib qo‘yilsa, qaysi mashina qancha yoqilg‘i sarflagani va daromad keltirgani darhol ko‘rinadi.",
          ],
          en: [
            "IFTA reconciles fuel taxes paid at the pump against miles driven per state every quarter.",
            "Enabling Class Tracking per Truck/Unit in QuickBooks Online lets owners compare fuel efficiency and net margin truck by truck.",
          ],
        },
      },
    ],
    keyTakeaway: {
      uz: "Fuel Card (EFS, Comdata, Wex) ko‘chirmalarini har hafta CSV formatda tekshirib, QuickBooks ga Unit (Truck #) kesimida kiriting.",
      en: "Import weekly Fuel Card statements (EFS, Comdata, Wex) and tag expenses by Truck Unit # in QuickBooks Online.",
    },
  },
];
