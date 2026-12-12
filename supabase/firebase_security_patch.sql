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
