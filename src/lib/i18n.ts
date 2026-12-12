export type Lang = "uz" | "en";

export const dictionaries = {
  uz: {
    nav: {
      home: "Bosh sahifa",
      services: "Mijozlar / Xizmatlar",
      lessons: "Darslar",
      standards: "Standartlar",
      qa: "Savol-Javob",
      login: "Kirish",
      logout: "Chiqish",
      cta: "Konsultatsiya",
    },
    home: {
      badge: "BHMS • US GAAP • IFRS Outsourcing & Academy",
      titleStart: "Milliy va Xalqaro standartlar asosida",
      titleHighlight: "aniq moliyaviy boshqaruv",
      subtitle:
        "O‘zbekiston bizneslari uchun 1C va soliq hisobi, AQSH logistika (US Trucking) kompaniyalari uchun QuickBooks Online va US GAAP asosida boshqaruv hisobi hamda amaliy buxgalteriya darslari.",
      btnClient: "Biznesingiz uchun xizmatlar",
      btnLessons: "Darslarni boshlash",
      btnQA: "Savol berish (Q&A)",
      stat1Label: "Mahalliy soliq & hisob",
      stat2Label: "QuickBooks & Logistics",
      stat3Label: "Xalqaro transformatsiya",
      cardLabel: "Nachtigal Standard",
      cardTitle: "Nima uchun gibrid yondashuv?",
      cardPoints: [
        {
          lead: "Mahalliy aniqlik:",
          text: "O‘zbekiston Soliq kodeksi va 21-son BHMS bo‘yicha xatosiz 1C yuritish va hisobotlar.",
        },
        {
          lead: "AQSH Logistika (Trucking) tajribasi:",
          text: "Faktoring, driver settlement, IFTA va QuickBooks Online P&L nazorati.",
        },
        {
          lead: "Shaffof moliyaviy ko‘rsatkichlar:",
          text: "Egasi uchun tushunarli Cash Flow va sof foyda hisoboti.",
        },
      ],
      splitTag: "Ikki yo‘nalishli platforma",
      splitTitle: "Sizga qaysi bo‘lim kerak?",
      splitDesc:
        "Mijozlar va biznes egalari uchun buxgalteriya autsorsingi hamda o‘quvchilar va moliyachilar uchun amaliy darslar alohida bo‘limlarga ajratilgan.",
      clientPortalTag: "Biznes va Mijozlar uchun",
      clientPortalTitle: "Buxgalteriya Xizmatlari & Konsalting",
      clientPortalDesc:
        "1C 8.3 bazasini yuritish, soliq hisobotlari, QuickBooks Online (US Trucking) va IFRS transformatsiyasi — bepul dastlabki tahlil bilan.",
      clientPortalBtn: "Xizmatlarni ko‘rish →",
      academyPortalTag: "Talabalar va Buxgalterlar uchun",
      academyPortalTitle: "Nachtigal Academy: Darslar & Qo‘llanmalar",
      academyPortalDesc:
        "Financial Accounting, 1C provodkalari, QuickBooks faktoring va IFRS bo‘yicha modullarga bo‘lingan amaliy darslar.",
      academyPortalBtn: "Darslarga o‘tish →",
      featuredLessonsTag: "Nachtigal Academy",
      featuredLessonsTitle: "So‘nggi buxgalteriya darslari",
      featuredLessonsLink: "Barcha darslar →",
      qaPreviewTag: "Jamiyat va Ekspertlar",
      qaPreviewTitle: "Savol-Javob bo‘limi",
      qaPreviewDesc:
        "Ro‘yxatdan o‘ting va 1C, BHMS, soliq yoki US Trucking QuickBooks bo‘yicha savolingizni qoldiring.",
      qaPreviewBtn: "Savol-Javobga kirish →",
    },
    footer: {
      rights: "© 2026 Nachtigal X.T Financial Group. Barcha huquqlar himoyalangan.",
      location: "Toshkent, O‘zbekiston (Masofaviy xizmat: O‘zbekiston & AQSH)",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      lessons: "Lessons",
      standards: "Standards",
      qa: "Q&A Forum",
      login: "Sign In",
      logout: "Sign Out",
      cta: "Consultation",
    },
    home: {
      badge: "NAS • US GAAP • IFRS Outsourcing & Academy",
      titleStart: "Precision Financial Management under",
      titleHighlight: "National & Global Standards",
      subtitle:
        "1C and tax compliance for Uzbekistan businesses, QuickBooks Online & US GAAP bookkeeping for US Trucking companies, plus practical accounting lessons.",
      btnClient: "Explore Client Services",
      btnLessons: "Start Learning",
      btnQA: "Ask a Question (Q&A)",
      stat1Label: "Local Tax & 1C",
      stat2Label: "QuickBooks & Logistics",
      stat3Label: "Global Transformation",
      cardLabel: "Nachtigal Standard",
      cardTitle: "Why a Hybrid Approach?",
      cardPoints: [
        {
          lead: "Local Precision:",
          text: "Error-free 1C accounting and tax reporting under Uzbekistan Tax Code & NAS #21.",
        },
        {
          lead: "US Trucking Expertise:",
          text: "Factoring, driver settlements, IFTA tracking, and QuickBooks Online P&L.",
        },
        {
          lead: "Transparent Metrics:",
          text: "Owner-ready Cash Flow and net profitability reporting.",
        },
      ],
      splitTag: "Dual-Purpose Platform",
      splitTitle: "Choose Your Path",
      splitDesc:
        "Dedicated client outsourcing services for business owners and structured accounting lessons for learners are clearly separated.",
      clientPortalTag: "For Businesses & Clients",
      clientPortalTitle: "Accounting Outsourcing & Advisory",
      clientPortalDesc:
        "1C 8.3 bookkeeping, Uzbekistan tax compliance, QuickBooks Online for US Trucking, and IFRS transformation.",
      clientPortalBtn: "View Client Services →",
      academyPortalTag: "For Learners & Accountants",
      academyPortalTitle: "Nachtigal Academy: Lessons & Guides",
      academyPortalDesc:
        "Modular lessons on Financial Accounting, 1C journal entries, QuickBooks factoring, and IFRS.",
      academyPortalBtn: "Browse All Lessons →",
      featuredLessonsTag: "Nachtigal Academy",
      featuredLessonsTitle: "Featured Accounting Lessons",
      featuredLessonsLink: "All Lessons →",
      qaPreviewTag: "Community & Experts",
      qaPreviewTitle: "Accounting Q&A Forum",
      qaPreviewDesc:
        "Create an account to ask questions about 1C, local taxes, or US Trucking QuickBooks and get verified answers.",
      qaPreviewBtn: "Open Q&A Forum →",
    },
    footer: {
      rights: "© 2026 Nachtigal X.T Financial Group. All rights reserved.",
      location: "Tashkent, Uzbekistan (Remote Service: Uzbekistan & USA)",
    },
  },
} as const;
