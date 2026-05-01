-- VoonIQ Markkinointistudio - Supabase Schema
-- Run this in Supabase SQL Editor on a fresh project.

-- =============================================================
-- 1. PROFILES (extends auth.users with app metadata)
-- =============================================================
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  company     text,
  created_at  timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile row on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================================
-- 2. PROJECTS (a business/product the user is marketing)
-- =============================================================
create table if not exists public.projects (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  name          text not null,
  product_type  text,                -- e.g. "SaaS", "Verkkokauppa"
  audience      text,                -- target audience description
  problem       text,                -- problem solved
  unique_value  text,                -- USP / differentiator
  tone          text,                -- voice & tone
  website_url   text,
  created_at    timestamptz default now() not null,
  updated_at    timestamptz default now() not null
);

alter table public.projects enable row level security;

create policy "projects_owner_all"
  on public.projects for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index if not exists projects_user_id_idx on public.projects(user_id);

-- =============================================================
-- 3. TOOL RUNS (saved outputs from each marketing tool)
-- =============================================================
create table if not exists public.tool_runs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  project_id  uuid references public.projects(id) on delete set null,
  tool_slug   text not null,         -- e.g. "copywriting", "cold-email"
  title       text,
  input       jsonb not null,        -- form payload sent to AI
  output      text not null,         -- AI-generated content (markdown)
  created_at  timestamptz default now() not null
);

alter table public.tool_runs enable row level security;

create policy "tool_runs_owner_all"
  on public.tool_runs for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index if not exists tool_runs_user_idx on public.tool_runs(user_id, created_at desc);
create index if not exists tool_runs_tool_idx on public.tool_runs(user_id, tool_slug, created_at desc);

-- =============================================================
-- 4. COOKIE CONSENT (audit trail for GDPR)
-- =============================================================
create table if not exists public.cookie_consents (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users(id) on delete set null,
  session_id   text,
  preferences  jsonb not null,       -- { necessary: true, analytics: bool, marketing: bool }
  created_at   timestamptz default now() not null
);

alter table public.cookie_consents enable row level security;

create policy "cookie_consent_insert_anyone"
  on public.cookie_consents for insert
  with check (true);

create policy "cookie_consent_select_own"
  on public.cookie_consents for select
  using (auth.uid() = user_id);
