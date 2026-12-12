export interface StandardRow {
  criteria: { uz: string; en: string };
  bhms: { uz: string; en: string };
  gaap: { uz: string; en: string };
  ifrs: { uz: string; en: string };
}

export const STANDARDS_ROWS: StandardRow[] = [
  {
    criteria: { uz: "Asosiy dastur", en: "Primary Software" },
    bhms: { uz: "1C:Buxgalteriya 8.3, Didox, My.soliq", en: "1C:Accounting 8.3, Didox, My.soliq" },
    gaap: { uz: "QuickBooks Online, Xero, Gusto", en: "QuickBooks Online, Xero, Gusto" },
    ifrs: { uz: "ERP / 1C IFRS / Excel transformatsiya", en: "ERP / 1C IFRS / Excel Transformation" },
  },
  {
    criteria: { uz: "Ombor (Inventar) usuli", en: "Inventory Costing" },
    bhms: { uz: "FIFO, AVECO (LIFO yo‘q)", en: "FIFO, Weighted Avg (No LIFO)" },
    gaap: { uz: "FIFO, LIFO, Weighted Avg", en: "FIFO, LIFO, Weighted Avg" },
    ifrs: { uz: "FIFO, Weighted Avg (LIFO taqiqlangan)", en: "FIFO, Weighted Avg (LIFO prohibited)" },
  },
  {
    criteria: { uz: "Debitorlik qarzlari (Bad Debt)", en: "Bad Debt Accounting" },
    bhms: { uz: "Dargumon qarzlar rezervi (21-son BHMS)", en: "Bad Debt Reserve (NAS #21)" },
    gaap: { uz: "CECL / Allowance Method (ASC 326)", en: "CECL / Allowance Method (ASC 326)" },
    ifrs: { uz: "IFRS 9 (Expected Credit Loss)", en: "IFRS 9 (Expected Credit Loss)" },
  },
  {
    criteria: { uz: "Asosiy maqsad", en: "Primary Objective" },
    bhms: { uz: "Soliq va davlat organlari hisoboti", en: "Tax compliance & statutory reporting" },
    gaap: { uz: "Investorlar, bank va CPA soliq hisobi", en: "Investors, lenders & CPA tax filing" },
    ifrs: { uz: "Xalqaro kapital va shaffoflik", en: "Global capital markets & transparency" },
  },
  {
    criteria: { uz: "Qoidalarga yondashuv", en: "Framework Style" },
    bhms: { uz: "Qat'iy schyotlar rejasi (4010, 6410...)", en: "Prescribed statutory Chart of Accounts" },
    gaap: { uz: "Qoidalarga asoslangan (Rules-based)", en: "Rules-based accounting standards" },
    ifrs: { uz: "Tamoyillarga asoslangan (Principles-based)", en: "Principles-based global standards" },
  },
];

export const STANDARDS_FAQ = {
  uz: [
    {
      q: "O‘zbekiston kompaniyasiga qachon IFRS kerak bo‘ladi?",
      a: "Kompaniya xalqaro banklardan kredit olmoqchi bo‘lsa, xorijiy investor jalb qilsa yoki yirik soliq to‘lovchi sifatida qonun talab qilgan toifaga kirsa, BHMS hisobotlari IFRS (MHXS) ga transformatsiya qilinadi.",
    },
    {
      q: "AQSHda ochilgan LLC uchun O‘zbekistondan turib QuickBooks yuritish mumkinmi?",
      a: "Ha. Bank ko‘chirmalari, faktoring (RTS, Apex, OTR) va fuel card kabinetlari onlayn ishlaydi. Nachtigal jamoasi har hafta QuickBooks Online bazasini to‘liq yuritib, yil yakunida AQSH CPA ga tayyor hisobot topshiradi.",
    },
    {
      q: "BHMS da LIFO usulidan foydalanish mumkinmi?",
      a: "Yo‘q. O‘zbekiston Milliy standartlari (BHMS) hamda IFRS da LIFO taqiqlangan — faqat FIFO yoki o‘rtacha tortilgan qiymat (AVECO) qo‘llaniladi.",
    },
  ],
  en: [
    {
      q: "When does an Uzbekistan company need IFRS transformation?",
      a: "When seeking international financing, onboarding foreign investors, or meeting statutory thresholds for large taxpayers.",
    },
    {
      q: "Can QuickBooks Online for a US Trucking LLC be managed remotely?",
      a: "Yes. Bank feeds, factoring portals (RTS, Apex, OTR), and fuel card reports are cloud-based, allowing daily bookkeeping and clean year-end handoff to your US CPA.",
    },
    {
      q: "Is LIFO allowed under Uzbekistan NAS or IFRS?",
      a: "No. Both Uzbekistan NAS and IFRS prohibit LIFO; only FIFO and Weighted Average are permitted.",
    },
  ],
};
