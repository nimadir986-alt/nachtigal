export interface ServiceTrack {
  id: string;
  code: string;
  featured?: boolean;
  badge?: { uz: string; en: string };
  title: { uz: string; en: string };
  description: { uz: string; en: string };
  idealFor: { uz: string; en: string };
  deliverables: { uz: string[]; en: string[] };
  ctaLabel: { uz: string; en: string };
}

export const SERVICE_TRACKS: ServiceTrack[] = [
  {
    id: "bhms-1c",
    code: "BHMS",
    title: {
      uz: "Milliy Buxgalteriya & 1C 8.3",
      en: "National Accounting & 1C 8.3",
    },
    description: {
      uz: "O‘zbekistondagi MChJ va YaTTlar uchun to‘liq buxgalteriya autsorsingi va soliq xavfsizligi.",
      en: "Full-cycle accounting outsourcing and tax compliance for LLCs and sole proprietors in Uzbekistan.",
    },
    idealFor: {
      uz: "Savdo, xizmat ko‘rsatish va ishlab chiqarish korxonalari (MChJ / YaTT)",
      en: "Local trade, service, and manufacturing LLCs in Uzbekistan",
    },
    deliverables: {
      uz: [
        "1C 8.3 bazasini noldan yuritish va oldingi davrni tiklash",
        "Soliq hisobotlari (QQS, Foyda, Aylanma, JShDS)",
        "Didox, My.soliq, My.mehnat va bank-klient nazorati",
        "Kadrlar hisobi va oylik maosh hisob-kitobi",
      ],
      en: [
        "1C 8.3 setup, historical cleanup, and daily bookkeeping",
        "Tax filings (VAT, Corporate Profit, Turnover, Payroll)",
        "Didox, My.soliq, My.mehnat, and bank reconciliation",
        "HR administration and monthly payroll calculation",
      ],
    },
    ctaLabel: { uz: "1C bo‘yicha konsultatsiya", en: "Book 1C Review" },
  },
  {
    id: "us-gaap",
    code: "GAAP",
    featured: true,
    badge: { uz: "US Logistics Focus", en: "US Logistics Focus" },
    title: {
      uz: "US GAAP & Trucking Bookkeeping",
      en: "US GAAP & Trucking Bookkeeping",
    },
    description: {
      uz: "AQSH logistika (carrier / dispatch / owner-operator) va xizmat ko‘rsatish kompaniyalari uchun QuickBooks Online hisobi.",
      en: "Dedicated QuickBooks Online bookkeeping for US trucking carriers, dispatchers, and service LLCs.",
    },
    idealFor: {
      uz: "AQSHda faoliyat yurituvchi Carrier, Dispatch va Broker kompaniyalar",
      en: "US-based Trucking Carriers, Dispatch agencies, and Service LLCs",
    },
    deliverables: {
      uz: [
        "QuickBooks Online kundalik tranzaksiyalar va bank reconciliation",
        "Factoring, Fuel Card (EFS/Wex) va Driver Settlement hisobi",
        "Oylik P&L (Unit kesimida), Balance Sheet va Cash Flow",
        "AQSH CPA (Tax Return 1120 / 1065) uchun tayyor toza baza",
      ],
      en: [
        "Daily QuickBooks Online categorization & bank reconciliation",
        "Factoring fees, fuel cards, and weekly driver settlements",
        "Monthly P&L (by Truck Unit), Balance Sheet & Cash Flow",
        "CPA-ready books for US federal & state tax returns",
      ],
    },
    ctaLabel: { uz: "QuickBooks tahlil olish", en: "Get QuickBooks Audit" },
  },
  {
    id: "ifrs",
    code: "IFRS",
    badge: { uz: "So‘rov asosida", en: "On Request" },
    title: {
      uz: "IFRS (MHXS) & Moliyaviy Tahlil",
      en: "IFRS & Financial Advisory",
    },
    description: {
      uz: "Investorlar va xalqaro hamkorlar bilan ishlovchi kompaniyalar uchun hisobotlarni xalqaro standartlarga o‘tkazish.",
      en: "Financial statement transformation and executive management reporting for international partners and investors.",
    },
    idealFor: {
      uz: "Xorijiy investitsiya jalb qiluvchi yoki bir nechta filialga ega bizneslar",
      en: "Growing enterprises preparing for investors, banks, or audits",
    },
    deliverables: {
      uz: [
        "BHMS dan IFRS (MHXS) ga hisobot transformatsiyasi",
        "Egasi uchun boshqaruv hisobi (Management Reporting)",
        "Debitorlik qarzlari va ombor zaxiralari auditi",
        "Moliyaviy modellashtirish va Cash Flow rejalash (Excel)",
      ],
      en: [
        "NAS to IFRS financial statement transformation",
        "Executive Management Reporting dashboards",
        "Accounts Receivable & Inventory valuation audit",
        "Custom Excel financial modeling & Cash Flow forecasting",
      ],
    },
    ctaLabel: { uz: "So‘rov qoldirish", en: "Request Advisory" },
  },
];

export const ONBOARDING_STEPS = {
  uz: [
    {
      step: "01",
      title: "Bepul Dastlabki Audit",
      desc: "1C 8.3 yoki QuickBooks Online bazangizni ko‘rib chiqamiz, xato va soliq xatarlarini aniqlaymiz.",
    },
    {
      step: "02",
      title: "Tizimni Tartibga Solish",
      desc: "Schyotlar rejasi, debitorlik, faktoring va hujjat aylanishini Nachtigal standartiga o‘tkazamiz.",
    },
    {
      step: "03",
      title: "Oylik Nazorat va Hisobot",
      desc: "Har oy muddatidan oldin soliq hisobotlari, P&L va tushunarli Cash Flow hisobotini olasiz.",
    },
  ],
  en: [
    {
      step: "01",
      title: "Complimentary Initial Review",
      desc: "We inspect your 1C 8.3 or QuickBooks Online file to identify reconciliation gaps and compliance risks.",
    },
    {
      step: "02",
      title: "System Cleanup & Setup",
      desc: "We align your Chart of Accounts, AR tracking, factoring, and document workflows to Nachtigal standards.",
    },
    {
      step: "03",
      title: "Ongoing Close & Reporting",
      desc: "Receive timely tax filings alongside owner-ready monthly P&L, Balance Sheet, and Cash Flow reports.",
    },
  ],
};
