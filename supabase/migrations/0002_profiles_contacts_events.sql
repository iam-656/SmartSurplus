-- 0002_profiles_contacts_events.sql
-- profiles, private_contacts, clerk_events, current_profile_id(), and first-login helper

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text not null unique,
  role public.user_role,
  display_name text not null check (char_length(display_name) between 1 and 60),
  city text,
  deleted_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create table if not exists public.private_contacts (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  phone text,
  address text,
  location geography(Point, 4326),
  created_at timestamptz not null default now()
);

alter table public.private_contacts enable row level security;

create table if not exists public.clerk_events (
  svix_id text primary key,
  received_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.clerk_events enable row level security;

-- Helper: map Clerk JWT sub to profiles.id
create or replace function public.current_profile_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id from public.profiles
  where clerk_user_id = (auth.jwt() ->> 'sub')
    and deleted_at is null
  limit 1;
$$;

-- RLS for profiles: authenticated can read non-deleted basic profiles; anon none.
create policy profiles_select_authenticated
  on public.profiles
  for select
  to authenticated
  using (deleted_at is null);

create policy profiles_update_own
  on public.profiles
  for update
  to authenticated
  using (clerk_user_id = (auth.jwt() ->> 'sub') and deleted_at is null)
  with check (clerk_user_id = (auth.jwt() ->> 'sub') and deleted_at is null);

-- RLS for private_contacts: owner only (org active-pledge policy added in 0005_pledges)
create policy private_contacts_owner_all
  on public.private_contacts
  for all
  to authenticated
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id());

-- clerk_events has RLS enabled and NO policies: service role only.

-- First-login fallback / idempotent profile ensure
create or replace function public.ensure_profile(p_display_name text, p_role public.user_role default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_sub text := auth.jwt() ->> 'sub';
  v_id uuid;
begin
  if v_sub is null then
    raise exception 'FORBIDDEN: missing auth subject';
  end if;

  insert into public.profiles (clerk_user_id, display_name, role)
  values (v_sub, left(coalesce(nullif(trim(p_display_name), ''), 'Community member'), 60), p_role)
  on conflict (clerk_user_id) do update
    set role = coalesce(public.profiles.role, excluded.role)
  returning id into v_id;

  return v_id;
end;
$$;

