# NACHTIGAL X.T Financial Group — Ishga tushirish qo‘llanmasi

Ushbu loyiha **Next.js (App Router) + Tailwind CSS + Supabase** asosida qurilgan bo‘lib, **GitHub → Vercel → `nachtigal.mooo.com`** zanjiri orqali ishlaydi.

---

## 1. Supabase (Ro‘yxatdan o‘tish va Savol-Javob bazasi) ni sozlash

1. [supabase.com](https://supabase.com) da bepul hisob oching va **New Project** yarating.
2. Chap menyudan **SQL Editor** ga kiring, `supabase/schema.sql` faylidagi barcha SQL kodni nusxalab **Run** tugmasini bosing.
3. **Authentication → URL Configuration** bo‘limida:
   - **Site URL:** `https://nachtigal.mooo.com`
   - **Redirect URLs:** `https://nachtigal.mooo.com/auth/callback` (va test uchun `http://localhost:3000/auth/callback`) qo‘shing.
4. **Project Settings → API** bo‘limidan quyidagi 2 ta qiymatni oling:
   - `Project URL` (`NEXT_PUBLIC_SUPABASE_URL`)
   - `anon public` key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)

> **Ekspert/Admin bo‘lish:** Saytda (`/kirish`) o‘z emailingiz bilan ro‘yxatdan o‘tganingizdan keyin, Supabase **SQL Editor** da quyidagi buyruqni 1 marta bajaring:
> ```sql
> update public.profiles set role = 'expert'
> where id = (select id from auth.users where email = 'sizning@email.uz');
> ```

---

## 2. GitHub va Vercel orqali joylash

1. Loyihani GitHub repository ga yuklang (`git init`, `git add .`, `git commit -m "Initial Nachtigal platform"`, `git push`).
2. [vercel.com](https://vercel.com) ga GitHub orqali kiring → **Add New Project** → repongizni tanlang.
3. **Environment Variables** bo‘limiga quyidagilarni kiriting:
   - `NEXT_PUBLIC_SITE_URL` = `https://nachtigal.mooo.com`
   - `NEXT_PUBLIC_SUPABASE_URL` = *(Supabase Project URL)*
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = *(Supabase anon key)*
   - `GEMINI_API_KEY` = *(Ixtiyoriy — Google AI Studio dan bepul kalit olsangiz, "N" AI Yordamchi jonli Gemini modeli orqali javob beradi)*
4. **Deploy** tugmasini bosing.

---

## 3. `nachtigal.mooo.com` domenini ulash

1. Vercel loyiha sozlamalarida **Settings → Domains** ga `nachtigal.mooo.com` ni qo‘shing.
2. FreeDNS (freedns.afraid.org) panelida `nachtigal.mooo.com` yozuvini tahrirlab:
   - **Type:** `CNAME`
   - **Destination:** `cname.vercel-dns.com`
   qilib saqlang (GitHub Pages A/CNAME yozuvlari o‘rniga).
3. DNS yangilanishi (5–30 daqiqa) dan keyin Vercel avtomatik HTTPS SSL sertifikat beradi.

---

## 4. Google’da "buxgalteriya" qidiruvida chiqishi uchun (SEO)

1. [Google Search Console](https://search.google.com/search-console) ga kiring va `https://nachtigal.mooo.com` ni qo‘shing (HTML tag yoki DNS TXT orqali tasdiqlang).
2. **Sitemaps** bo‘limiga `sitemap.xml` ni kiriting (`https://nachtigal.mooo.com/sitemap.xml`).
3. Yangi darslar (`src/data/lessons.ts`) qo‘shganingiz sari Google ularni avtomatik indekslaydi.
