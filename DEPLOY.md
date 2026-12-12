# NACHTIGAL — Firebase Hosting (Spark)

**Bu yangi, hali production sinovidan o'tmagan statik variant.** Asl GitHub/Netlify loyihasini saqlang.

## 1. Avval domenni sinang
Firebase Console → Hosting (App Hosting emas) → Get started. Sinov HTML papkasini Firebase CLI orqali joylang. Add custom domain → `nachtigal.mooo.com`. Firebase bergan TXT/A yozuvlarini tekshiring. TXT tasdiqlash talab qilinadi; FreeDNS ruxsat bermasa domen ulanmaydi. Eski A yozuvlarini tasdiqlashdan oldin o‘chirmang.

## 2. Supabase
Mavjud bazada `supabase/firebase_security_patch.sql` faylini SQL Editor orqali bajaring. Yangi bazada `supabase/schema.sql` ishlatiladi (patch ichida bor). Avval backup oling. Eski expert rollarini tekshiring: patch oldingi noto‘g‘ri tayinlangan rollarni avtomatik olib tashlamaydi. Shaxsiy savollar RLS bilan himoyalanadi; ikki test akkaunt orqali albatta sinang.
Authentication → URL Configuration: Site URL `https://nachtigal.mooo.com`; redirect `https://nachtigal.mooo.com/auth/callback/`, shuningdek sinov uchun Firebase web.app manzili va localhost callback.

## 3. Windows / PowerShell
Node.js 22.13+ kerak. ZIP ni oching, ichida terminal oching.
```powershell
Copy-Item .env.example .env.local
notepad .env.local
npm ci
npm run build
npx firebase-tools login
npx firebase-tools projects:list
npx firebase-tools deploy --only hosting --project YOUR_FIREBASE_PROJECT_ID
```
`.env.local` ichida Supabase Project URL va publishable/anon key ni haqiqiy qiymatga almashtiring. service_role yoki Gemini maxfiy kalitini NEXT_PUBLIC ga yozmang. `YOUR_FIREBASE_PROJECT_ID` ni Firebase konsolidagi haqiqiy ID bilan almashtiring. `firebase.json` tayyor; `out/` build vaqtida yaratiladi. `firebase init` yoki App Hosting talab qilinmaydi.

## 4. Sinov
Bosh sahifa, darslar, til, login, logout, email callback, savol/javob (ochiq/shaxsiy), ekspert roli, konsultatsiya haqiqatan bazaga tushishi, sitemap.xml va robots.txt. Hosting domeni tasdiqlanmaguncha production DNS ni almashtirmang.

## 5. Cheklovlar
- Gemini jonli API ushbu variantda yo‘q; eski bilimlar bazasi yordamchisi saqlandi. Jonli Gemini uchun himoyalangan Edge Function va rate limit kerak.
- Dinamik savollar yangi `/savol-javob/savol/?id=...` manzilida brauzer orqali yuklanadi. Alohida savollar SEO/sitemapdan chiqarildi; darslar va asosiy sahifalar saqlandi.
- `/api/health` va avtomatik keepalive olib tashlandi; Supabase free inactivity siyosati saqlanadi.
- Firebase loyihasida deploy, DNS, SSL, Supabase RLS va login real akkaunt bilan hali tekshirilishi kerak.
- Search Console: domen ishlagandan keyin URL prefix `https://nachtigal.mooo.com/`, HTML tasdiqlash fayli `public/` ichiga, qayta build/deploy va sitemap.xml yuborish. Google reytingi kafolatlanmaydi.

## Tekshiruv holati (2026-12-12)
Windowsda Node.js v24.14.1, npm 11.11.0 va Firebase CLI 15.14.0 tekshirildi. `npm ci`, `npx tsc --noEmit` va haqiqiy Supabase public URL/publishable key bilan `npm run build` muvaffaqiyatli bajarildi; 19 ta statik sahifa yaratildi. `npm run lint` 0 xato, 3 ta ichki navigatsiya ogohlantirishi bilan tugadi. Tuzatilgan manba kod Firebase Hosting ga deploy qilindi. `https://nachtigal-fg.web.app/`, `/kirish/`, `/savol-javob/`, `/xizmatlar/`, `/sitemap.xml` va `/robots.txt` HTTP 200 qaytardi. Supabase Auth settings va public REST GET HTTP 200 qaytardi, ammo login, savol-javob yozish va konsultatsiya yozish real foydalanuvchi bilan tasdiqlanmagan. `nachtigal.mooo.com` uchun `hosting-site=nachtigal-fg` TXT FreeDNS authoritative DNS serverida ko‘rindi. FreeDNS `_acme-challenge.nachtigal.mooo.com` TXT yozuvini oddiy hisobga ruxsat bermagani uchun domen hali ulanmagan; Firebase Advanced Setup A yozuvi IP manzilini hali ko‘rsatmayapti. AI yordamchisi hozir mahalliy bilimlar bazasi javoblarini beradi, jonli Gemini emas. Supabase SQL patchi qo‘llanmagan.
