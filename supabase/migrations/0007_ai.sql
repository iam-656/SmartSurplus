-- 0007_ai.sql
-- ai_usage_daily, ai_usage_user, ai_cache (all with RLS enabled)

create table if not exists public.ai_usage_daily (
  day date primary key,
  total integer not null default 0 check (total >= 0),
  created_at timestamptz not null default now()
);

alter table public.ai_usage_daily enable row level security;

create table if not exists public.ai_usage_user (
  day date not null,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  count integer not null default 0 check (count >= 0),
  created_at timestamptz not null default now(),
  primary key (day, profile_id)
);

alter table public.ai_usage_user enable row level security;

create table if not exists public.ai_cache (
  image_hash text primary key,
  result jsonb not null,
  model text not null,
  created_at timestamptz not null default now()
);

alter table public.ai_cache enable row level security;

create policy ai_usage_user_select_own
  on public.ai_usage_user
  for select
  to authenticated
  using (profile_id = public.current_profile_id());

