-- ─────────────────────────────────────────────────────────
-- HYSSOP ACADEMY — Database Migration
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ─────────────────────────────────────────────────────────

-- ── 1. profiles table ────────────────────────────────────
create table if not exists public.profiles (
  id                  uuid        primary key references auth.users(id) on delete cascade,
  email               text        not null,
  has_academy_access  boolean     not null default false,
  created_at          timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can read their own row
create policy "profiles: users read own"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own row BUT NOT has_academy_access.
-- We use a column-level check: the new value of has_academy_access must
-- equal the existing value (i.e. the user cannot change it themselves).
-- Only the service-role webhook bypasses RLS and can flip it.
create policy "profiles: users update own non-sensitive columns"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    -- Prevent any authenticated user from escalating their own access flag
    AND has_academy_access = (
      select has_academy_access from public.profiles where id = auth.uid()
    )
  );

-- ── 2. academy_progress table ────────────────────────────
create table if not exists public.academy_progress (
  user_id   uuid    not null references public.profiles(id) on delete cascade,
  herb_id   integer not null check (herb_id >= 1 and herb_id <= 15),
  completed_at timestamptz not null default now(),
  primary key (user_id, herb_id)
);

alter table public.academy_progress enable row level security;

-- Users can only see their own progress rows
create policy "progress: users read own"
  on public.academy_progress for select
  using (auth.uid() = user_id);

-- Users can only insert rows for themselves
create policy "progress: users insert own"
  on public.academy_progress for insert
  with check (auth.uid() = user_id);

-- Users can only delete their own rows
create policy "progress: users delete own"
  on public.academy_progress for delete
  using (auth.uid() = user_id);

-- No UPDATE policy on progress — rows are deleted and re-inserted instead.
-- This prevents any partial-update attack surface.

-- ── 3. Auto-create profile on sign-up ────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
