-- 0003_organizations.sql
-- organizations, organization_contacts, admin_actions, approval policies

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  owner_profile_id uuid not null unique references public.profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80),
  city text not null default '',
  location geography(Point, 4326) not null,
  accepted_categories public.item_category[] not null default '{}',
  status public.org_status not null default 'pending',
  is_demo boolean not null default false,
  status_reason text,
  created_at timestamptz not null default now()
);

create index if not exists organizations_location_idx on public.organizations using gist (location);
create index if not exists organizations_status_idx on public.organizations (status);

alter table public.organizations enable row level security;

create table if not exists public.organization_contacts (
  organization_id uuid primary key references public.organizations(id) on delete cascade,
  phone text,
  email text,
  address text,
  created_at timestamptz not null default now()
);

alter table public.organization_contacts enable row level security;

create table if not exists public.admin_actions (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references public.profiles(id),
  action text not null,
  target_type text not null,
  target_id uuid not null,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists admin_actions_created_idx on public.admin_actions (created_at desc);

alter table public.admin_actions enable row level security;

-- Helper: check if current user is admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where clerk_user_id = (auth.jwt() ->> 'sub')
      and role = 'admin'
      and deleted_at is null
  );
$$;

-- RLS: organizations
create policy organizations_select_public
  on public.organizations
  for select
  to anon, authenticated
  using (status = 'approved' or owner_profile_id = public.current_profile_id() or public.is_admin());

create policy organizations_insert_owner
  on public.organizations
  for insert
  to authenticated
  with check (owner_profile_id = public.current_profile_id() and status = 'pending');

create policy organizations_update_owner
  on public.organizations
  for update
  to authenticated
  using (owner_profile_id = public.current_profile_id())
  with check (owner_profile_id = public.current_profile_id());

-- RLS: organization_contacts (never anon)
create policy organization_contacts_select_auth
  on public.organization_contacts
  for select
  to authenticated
  using (
    exists (
      select 1 from public.organizations o
      where o.id = organization_contacts.organization_id
        and (o.status = 'approved' or o.owner_profile_id = public.current_profile_id() or public.is_admin())
    )
  );

create policy organization_contacts_write_owner
  on public.organization_contacts
  for all
  to authenticated
  using (
    exists (
      select 1 from public.organizations o
      where o.id = organization_contacts.organization_id
        and o.owner_profile_id = public.current_profile_id()
    )
  )
  with check (
    exists (
      select 1 from public.organizations o
      where o.id = organization_contacts.organization_id
        and o.owner_profile_id = public.current_profile_id()
    )
  );

-- RLS: admin_actions (admin only)
create policy admin_actions_admin_select
  on public.admin_actions
  for select
  to authenticated
  using (public.is_admin());

