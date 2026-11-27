-- Run this entire file in Supabase > SQL Editor > New query.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid())
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Odisha Government',
  type text not null default 'job' check (type in ('job','admit_card','result','answer_key')),
  department text,
  qualification text,
  vacancies text,
  last_date date,
  description text,
  details text,
  notification_url text,
  apply_url text,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  source text not null default 'manual' check (source in ('manual','scanner')),
  source_url text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists jobs_status_created_idx on public.jobs(status, created_at desc);
create unique index if not exists jobs_source_url_unique on public.jobs(source_url) where source_url is not null;
alter table public.jobs enable row level security;

drop policy if exists "Public can read published jobs" on public.jobs;
create policy "Public can read published jobs" on public.jobs
for select to anon, authenticated using (status = 'published' or public.is_admin());

drop policy if exists "Admins can insert jobs" on public.jobs;
create policy "Admins can insert jobs" on public.jobs
for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins can update jobs" on public.jobs;
create policy "Admins can update jobs" on public.jobs
for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete jobs" on public.jobs;
create policy "Admins can delete jobs" on public.jobs
for delete to authenticated using (public.is_admin());

-- IMPORTANT: After creating your Auth user, run this separately after replacing the UUID:
-- insert into public.admin_users(user_id) values ('YOUR_AUTH_USER_UUID');
