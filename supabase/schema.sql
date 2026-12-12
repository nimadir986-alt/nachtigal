-- NACHTIGAL X.T Financial Group — Supabase PostgreSQL Schema
-- Ushbu SQL kodni Supabase Dashboard -> SQL Editor ga nusxalab Run qiling.

-- 1. Foydalanuvchi profillari (Ro'yxatdan o'tganlar: user, client, expert)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null default 'Foydalanuvchi',
  role text not null default 'user' check (role in ('user', 'client', 'expert')),
  company_name text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profillarni hamma ko'rishi mumkin"
  on public.profiles for select
  using (true);

create policy "Foydalanuvchi faqat o'z profilini yangilaydi"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Foydalanuvchi o'z profilini yarata oladi"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Yangi foydalanuvchi ro'yxatdan o'tganda avtomatik profil yaratish
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := coalesce(new.raw_user_meta_data ->> 'role', 'user');
  if requested_role not in ('user', 'client') then
    requested_role := 'user';
  end if;

  insert into public.profiles (id, full_name, role, company_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    requested_role,
    nullif(trim(new.raw_user_meta_data ->> 'company_name'), '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Savol-Javob: Savollar jadvali
create table if not exists public.questions (
  id uuid default gen_random_uuid() primary key,
  author_id uuid references public.profiles(id) on delete cascade not null,
  title text not null check (char_length(title) >= 8),
  body text not null check (char_length(body) >= 15),
  category text not null default 'bhms_1c' check (category in ('bhms_1c', 'us_gaap', 'ifrs', 'lessons')),
  is_private boolean not null default false,
  is_resolved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.questions enable row level security;

create policy "Ochiq savollar hamma uchun, shaxsiy savollar muallif va ekspert uchun"
  on public.questions for select
  using (
    is_private = false
    or auth.uid() = author_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'expert'
    )
  );

create policy "Ro'yxatdan o'tganlar savol bera oladi"
  on public.questions for insert
  to authenticated
  with check (auth.uid() = author_id);

create policy "Muallif yoki ekspert savolni yangilashi mumkin"
  on public.questions for update
  to authenticated
  using (
    auth.uid() = author_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'expert'
    )
  );

create policy "Muallif yoki ekspert savolni o'chirishi mumkin"
  on public.questions for delete
  to authenticated
  using (
    auth.uid() = author_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'expert'
    )
  );

-- 3. Savol-Javob: Javoblar jadvali
create table if not exists public.answers (
  id uuid default gen_random_uuid() primary key,
  question_id uuid references public.questions(id) on delete cascade not null,
  author_id uuid references public.profiles(id) on delete cascade not null,
  body text not null check (char_length(body) >= 5),
  is_accepted boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.answers enable row level security;

create policy "Javoblarni savolga ruxsati borlar ko'radi"
  on public.answers for select
  using (
    exists (
      select 1 from public.questions q
      where q.id = answers.question_id
      and (
        q.is_private = false
        or q.author_id = auth.uid()
        or exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.role = 'expert'
        )
      )
    )
  );

create policy "Ro'yxatdan o'tganlar ruxsat etilgan savolga javob yoza oladi"
  on public.answers for insert
  to authenticated
  with check (
    auth.uid() = author_id
    and exists (
      select 1 from public.questions q
      where q.id = answers.question_id
      and (
        q.is_private = false
        or q.author_id = auth.uid()
        or exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.role = 'expert'
        )
      )
    )
  );

create policy "Ekspert yoki savol muallifi javobni tasdiqlashi mumkin"
  on public.answers for update
  to authenticated
  using (
    auth.uid() = author_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'expert'
    )
    or exists (
      select 1 from public.questions q
      where q.id = answers.question_id and q.author_id = auth.uid()
    )
  );

-- 4. Mijozlar konsultatsiya so'rovlari
create table if not exists public.consultations (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  contact text not null,
  service text not null,
  notes text,
  user_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.consultations enable row level security;

create policy "Hamma konsultatsiya so'rovi yubora oladi"
  on public.consultations for insert
  with check (true);

create policy "Faqat ekspert so'rovlarni ko'radi"
  on public.consultations for select
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'expert'
    )
  );

-- 5. API rollari uchun jadval ruxsatlari (RLS qoidalari xavfsizlikni nazorat qiladi)
grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant select on public.questions to anon, authenticated;
grant insert, update, delete on public.questions to authenticated;
grant select on public.answers to anon, authenticated;
grant insert, update on public.answers to authenticated;
grant insert on public.consultations to anon, authenticated;
grant select on public.consultations to authenticated;

-- Eslatma: O'zingiz ro'yxatdan o'tganingizdan keyin admin/ekspert bo'lish uchun
-- quyidagi so'rovni email manzilingiz bilan SQL Editor da 1 marta ishga tushiring:
-- update public.profiles set role = 'expert'
-- where id = (select id from auth.users where email = 'sizning@email.uz');

-- Existing database: run as postgres from Supabase SQL Editor before deployment.
begin;
revoke insert, update on public.profiles from anon, authenticated;
revoke insert (id, full_name, role, company_name, created_at), update (id, full_name, role, company_name, created_at) on public.profiles from anon, authenticated;
grant update (full_name, company_name) on public.profiles to authenticated;
-- Profiles are created only by the existing auth trigger; expert promotion is admin-only.
drop policy if exists "Foydalanuvchi o'z profilini yarata oladi" on public.profiles;
drop policy if exists "Hamma konsultatsiya so'rovi yubora oladi" on public.consultations;
create policy "Hamma konsultatsiya so'rovi yubora oladi" on public.consultations for insert with check (
 (user_id is null or user_id = auth.uid()) and char_length(trim(name)) >= 2 and char_length(trim(contact)) >= 4 and char_length(trim(service)) >= 1
);
-- Restrict acceptance updates to moderators and prevent author spoofing in updates.
drop policy if exists "Ekspert yoki savol muallifi javobni tasdiqlashi mumkin" on public.answers;
create policy "Ekspert yoki savol muallifi javobni tasdiqlashi mumkin" on public.answers for update to authenticated using (
 exists (select 1 from public.profiles p where p.id=auth.uid() and p.role='expert') or
 exists (select 1 from public.questions q where q.id=answers.question_id and q.author_id=auth.uid())
);
revoke update, insert on public.answers from anon, authenticated;
grant insert (question_id, author_id, body) on public.answers to authenticated;
grant update (is_accepted) on public.answers to authenticated;
revoke update on public.questions from anon, authenticated;
grant update (is_resolved) on public.questions to authenticated;
commit;
